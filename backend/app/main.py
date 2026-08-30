from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.schemas import StudentPredictionRequest
from src.models.schema import StudentInput
from src.services.prediction_service import PredictionService


app = FastAPI(
    title="Student Performance Prediction API",
    description="ML API for predicting final student grades.",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://student-performance-prediction-eight-lemon.vercel.app/",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

prediction_service = PredictionService()


@app.get("/")
def root():
    return {
        "message": "Student Performance Prediction API",
    }


@app.post("/predict")
def predict(request: StudentPredictionRequest):
    student = StudentInput(**request.model_dump())

    prediction = prediction_service.predict(student)

    return {
        "predicted_final_grade": round(prediction, 2),
    }