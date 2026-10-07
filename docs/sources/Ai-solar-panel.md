# AI Solar Panel Defect Mapping (U-Net + Streamlit)

Pixel-level defect segmentation for solar cell / panel Electroluminescence (EL) images using a U-Net model, with a Streamlit dashboard that visualizes the predicted defect mask, overlay, and an estimated **Efficiency Loss (%)**.

## What’s in this repo

- **Streamlit app**: upload an EL image → predict a defect mask → compute defect area and efficiency loss.
- **Training notebook**: U-Net training (via `segmentation-models`) + validation + saving `best_unet_model.h5`.
- **Dataset utilities**: a Keras `Sequence` generator and a KaggleHub downloader.

## Quickstart (run the dashboard)

### 1) Create an environment + install deps

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### 2) Run Streamlit

```bash
streamlit run streamlit_app/app.py
```

Then:
- Upload a `.jpg`/`.png` EL image in the sidebar.
- Adjust **Defect Confidence Threshold** to control how aggressive the defect mask is.

### Model weights (optional)

- If `best_unet_model.h5` exists in the project root, the app will use it.
- If it’s missing, the app runs in **demo mode** and generates a synthetic “defect mask” using edge detection (useful for UI demos, not for real defect scoring).

## Training (notebook)

Open and run the notebook:
- `Solar_Panel_Defect_Mapping.ipynb`

The notebook:
- Downloads the dataset using `kagglehub`
- Trains a U-Net (`segmentation-models`) with a ResNet34 backbone
- Saves the best model as `best_unet_model.h5`

After training, copy `best_unet_model.h5` into the repo root so `app.py` can load it.

## Dataset

This project is built around the Kaggle dataset:
- `xiaoyunchen666/dataset-of-solar-cells-defect-segmentation`

Notes:
- The dataset is **not** meant to be committed to Git (it’s large). This repo includes a `.gitignore` to keep it out.
- To download locally via KaggleHub:

```bash
python scripts/download_dataset.py
```

By default this downloads into `./dataset/`. You can override the target directory:

```bash
SOLAR_DATASET_DIR=/path/to/dataset python download_dataset.py
```

## How “Efficiency Loss (%)” is computed

The Streamlit app computes:

$$\text{EfficiencyLoss(\%)} = \frac{\#\text{defective pixels}}{\#\text{total pixels}} \times 100$$

It marks a panel as **DEFECTIVE** if `Efficiency Loss (%) > 0.05` (i.e. 0.05%).

## Project structure

- `streamlit_app/app.py` — Streamlit UI + inference + overlay visualization
- `notebooks/Solar_Panel_Defect_Mapping.ipynb` — model training notebook (U-Net)
- `src/solar_defect_mapping/dataset.py` — `DataGenerator` (Keras `Sequence`) for images/masks
- `scripts/download_dataset.py` — downloads the Kaggle dataset via `kagglehub`
- `scripts/generate_notebook.py` — regenerates the training notebook JSON (optional)
- `requirements.txt` — Python dependencies

## Troubleshooting

- If `tensorflow` is not installed or fails to import, the dashboard will still run in **demo mode**.
- If you get OpenCV GUI-related issues on servers, consider switching to `opencv-python-headless` (but for Streamlit on a desktop, `opencv-python` is fine).

## License

Add a license file if you plan to distribute this project.
