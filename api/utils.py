import os
import numpy as np
from tensorflow.keras.models import load_model
from PIL import Image

# -------------------------
# ABSOLUTE PATH HANDLING
# -------------------------
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FEATURE_EXTRACTOR_PATH = os.path.join(BASE_DIR, "models", "cnn_feature_extractor.h5")

IMG_SIZE = 128

# -------------------------
# LOAD CNN FEATURE EXTRACTOR
# -------------------------
feature_extractor = load_model(FEATURE_EXTRACTOR_PATH)

# -------------------------
# IMAGE PREPROCESSING
# -------------------------
def preprocess_image(image_file):
    image = Image.open(image_file).convert("L")
    image = image.resize((IMG_SIZE, IMG_SIZE))

    image = np.array(image, dtype=np.float32) / 255.0
    image = np.expand_dims(image, axis=-1)
    image = np.expand_dims(image, axis=0)

    return image

# -------------------------
# FEATURE EXTRACTION
# -------------------------
def extract_features(image_array):
    return feature_extractor.predict(image_array)
