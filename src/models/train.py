from src.data.loader import load_student_data
from src.data.splitter import split_features_target, split_train_test
from src.evaluation.metrics import evaluate_model
from src.models.pipeline import model_pipeline
import joblib
from src.config import MODEL_PATH

def train_model():
    df = load_student_data()

    X, y = split_features_target(df)

    X_train, X_test, y_train, y_test = split_train_test(X, y)

    model_pipeline.fit(X_train, y_train)

    metrics = evaluate_model(
        model_pipeline,
        X_test,
        y_test,
    )

    print("Model training completed.")
    print(f"MAE: {metrics['mae']:.4f}")
    print(f"RMSE: {metrics['rmse']:.4f}")
    print(f"R²: {metrics['r2']:.4f}")

    joblib.dump(
    model_pipeline,
    MODEL_PATH,
    )

    print(f"Model saved to: {MODEL_PATH}")  

    return model_pipeline


if __name__ == "__main__":
    train_model()