import joblib
import pandas as pd

from src.config import MODEL_PATH
from src.models.schema import StudentInput


class PredictionService:
    def __init__(self):
        self.model = joblib.load(MODEL_PATH)

    def predict(self, student: StudentInput) -> float:
        student_df = pd.DataFrame([student.to_dict()])

        prediction = self.model.predict(student_df)

        return float(prediction[0])