# SkinSight 🔬

A skin disease classifier built to learn transfer learning and class imbalance handling.

**Live Demo:** https://skinsight-ash007.vercel.app/

---

## What it does

Upload a photo of a skin condition and get an AI prediction across 8 disease classes: Melanoma, Melanocytic Nevi, Basal Cell Carcinoma, Actinic Keratosis, Benign Keratosis, Dermatofibroma, Vascular Lesions, and Squamous Cell Carcinoma.

> ⚠️ This is a learning project. Do not use for medical decisions. Always consult a dermatologist.

---

## Tech Stack

**Model**
- EfficientNet-B3 fine-tuned on ISIC 2019 dataset (25k images, 8 classes)
- Trained with weighted loss to handle class imbalance
- Exported to ONNX for inference

**Backend**
- FastAPI served on Hugging Face Spaces
- ONNX Runtime for inference

**Frontend**
- Next.js 15 + TypeScript + Tailwind CSS
- Deployed on Vercel

---

## Model Performance

| Metric | Score |
|--------|-------|
| Overall Accuracy | 77.7% |
| Macro F1 | 0.70 |
| Weighted AUC-ROC | ~0.97 |

---
