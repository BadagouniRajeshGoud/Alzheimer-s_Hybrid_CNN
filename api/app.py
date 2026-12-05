import os
import io
import base64
import joblib
import numpy as np
import matplotlib.pyplot as plt
import cv2

from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from api.utils import preprocess_image, extract_features

# =================================================
# PATH HANDLING
# =================================================
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SVM_MODEL_PATH = os.path.join(BASE_DIR, "models", "svm_classifier.pkl")

# =================================================
# LOAD MODEL
# =================================================
svm_model = joblib.load(SVM_MODEL_PATH)

# =================================================
# CLASS LABELS
# =================================================
CLASS_NAMES = [
    "Mild Impairment",
    "Moderate Impairment",
    "No Impairment",
    "Very Mild Impairment"
]

# =================================================
# SAFETY THRESHOLDS
# =================================================
CONFIDENCE_THRESHOLD = 0.70
ENTROPY_THRESHOLD = 1.20

# =================================================
# FASTAPI APP
# =================================================
app = FastAPI(
    title="Alzheimer's Disease Prediction API",
    description="Hybrid CNN–SVM MRI-based Alzheimer’s classification with MRI validation",
    version="1.3"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# =================================================
# ROOT
# =================================================
@app.get("/")
def root():
    return {"status": "Hybrid CNN–SVM API is running"}

# =================================================
# HELPER: ENTROPY
# =================================================
def prediction_entropy(probs):
    probs = np.clip(probs, 1e-9, 1.0)
    return -np.sum(probs * np.log(probs))

# =================================================
# HELPER: MRI VALIDATION (CRITICAL)
# =================================================
def is_likely_brain_mri(image_array):
    """
    Rejects non-brain images (leg, face, natural images).
    image_array shape: (1, H, W, 1)
    """
    img = image_array[0, :, :, 0]

    mean_intensity = np.mean(img)
    std_intensity = np.std(img)

    # Brain MRI is not too bright or too uniform
    if mean_intensity > 0.75 or std_intensity < 0.05:
        return False

    # Edge density check
    img_uint8 = (img * 255).astype(np.uint8)
    edges = cv2.Canny(img_uint8, 50, 150)
    edge_ratio = np.sum(edges > 0) / edges.size

    # Brain MRIs have moderate structural edges
    if edge_ratio < 0.02 or edge_ratio > 0.25:
        return False

    return True

# =================================================
# HELPER: PROBABILITY BAR CHART
# =================================================
def generate_probability_plot(probabilities):
    plt.figure(figsize=(6, 4))
    plt.bar(CLASS_NAMES, probabilities, color="steelblue")
    plt.ylabel("Probability")
    plt.ylim(0, 1)
    plt.title("Class-wise Prediction Probabilities")
    plt.xticks(rotation=20)
    plt.tight_layout()

    buf = io.BytesIO()
    plt.savefig(buf, format="png")
    plt.close()
    buf.seek(0)

    return base64.b64encode(buf.read()).decode("utf-8")

# =================================================
# PREDICTION ENDPOINT (ROBUST)
# =================================================
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    # -------------------------
    # Preprocess
    # -------------------------
    image_array = preprocess_image(file.file)

    # -------------------------
    # HARD MRI VALIDATION
    # -------------------------
    if not is_likely_brain_mri(image_array):
        return {
            "status": "rejected",
            "reason": "Input image is not a valid brain MRI"
        }

    # -------------------------
    # Feature extraction
    # -------------------------
    features = extract_features(image_array)

    # -------------------------
    # Predict
    # -------------------------
    probabilities = svm_model.predict_proba(features)[0]
    prediction = int(np.argmax(probabilities))

    max_confidence = float(np.max(probabilities))
    entropy = float(prediction_entropy(probabilities))

    # -------------------------
    # OOD / UNCERTAINTY CHECK
    # -------------------------
    if max_confidence < CONFIDENCE_THRESHOLD or entropy > ENTROPY_THRESHOLD:
        return {
            "status": "rejected",
            "reason": "Uncertain or out-of-distribution MRI",
            "confidence": round(max_confidence, 4),
            "entropy": round(entropy, 4)
        }

    # -------------------------
    # Visualization
    # -------------------------
    prob_plot = generate_probability_plot(probabilities.tolist())

    # -------------------------
    # VALID RESPONSE
    # -------------------------
    return {
        "status": "accepted",
        "predicted_class": CLASS_NAMES[prediction],
        "confidence": round(max_confidence, 4),
        "entropy": round(entropy, 4),
        "class_probabilities": {
            CLASS_NAMES[i]: round(float(probabilities[i]), 4)
            for i in range(len(CLASS_NAMES))
        },
        "probability_plot_base64": prob_plot
    }
