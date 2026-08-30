from pathlib import Path

import pandas as pd


BASE_DIR = Path(__file__).resolve().parents[2]
DATA_PATH = BASE_DIR / "data" / "student_data.csv"


def load_student_data() -> pd.DataFrame:
    """Load the raw student performance dataset."""
    return pd.read_csv(DATA_PATH)