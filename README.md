# Alzheimer's Hybrid CNN

Alzheimer's stage detection from brain MRI scans using a **hybrid CNN + SVM** model. A CNN extracts features from the MRI image, and an SVM classifier predicts the stage. The project includes a REST API and a web app for uploading scans and viewing results.

> **Disclaimer:** This project is for educational and research purposes only. It is not a medical device and must not be used for diagnosis.

## Classes

The model predicts one of four stages:

- No Impairment
- Very Mild Impairment
- Mild Impairment
- Moderate Impairment

## How it works

1. An MRI image is preprocessed (resized and normalised).
2. The CNN feature extractor turns the image into a feature vector.
3. The SVM classifier predicts the stage from those features.
4. The API returns the predicted class and the probability for each class.

## Project structure

```
Alzheimer's_Hybrid_CNN/
├── api/          # Backend API (app.py, schemas.py, utils.py)
├── frontend/     # Web app (React + TypeScript + Vite + Tailwind)
├── models/       # Trained CNN (.h5) and SVM (.pkl) models, saved features
├── notebooks/    # Training and evaluation notebooks
├── results/      # Classification report and confusion matrix
└── README.md
```

## Notebooks

Run them in order:

| Notebook | Purpose |
|---|---|
| `01_eda.ipynb` | Explore the dataset |
| `02_preprocessing.ipynb` | Prepare images |
| `03_cnn_training.ipynb` | Train the CNN |
| `04_feature_extraction.ipynb` | Extract CNN features |
| `05_svm_training.ipynb` | Train the SVM classifier |
| `06_evaluation.ipynb` | Evaluate the model |

## Web app features

- Upload an MRI scan and get a prediction
- Confidence gauge, probability bar chart and pie chart
- Downloadable PDF report
- Chatbot with Alzheimer's Q&A
- About and visualization pages

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/BadagouniRajeshGoud/Alzheimer-s_Hybrid_CNN.git
cd Alzheimer-s_Hybrid_CNN
```

### 2. Run the API

Install the Python packages used in `api/app.py` and the notebooks (TensorFlow/Keras, scikit-learn, FastAPI, Uvicorn, NumPy, Pillow), then start the server from the project root:

```bash
pip install tensorflow scikit-learn fastapi uvicorn numpy pillow python-multipart
uvicorn api.app:app --reload
```

The API runs at `http://127.0.0.1:8000`. API docs are at `http://127.0.0.1:8000/docs`.

### 3. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open the local address shown in the terminal (usually `http://localhost:5173`).

## Dataset

The MRI dataset is **not included** in this repository because of its size. Download it separately and place it in a `dataset/` folder in the project root, with `train` and `test` subfolders for each class.

## Tech stack

- **Machine learning:** TensorFlow/Keras (CNN), scikit-learn (SVM)
- **Backend:** Python, FastAPI
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui

## Results

See the `results/` folder for the classification report and confusion matrix.

## Author

Rajesh Goud Badagouni
