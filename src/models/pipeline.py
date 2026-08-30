from sklearn.ensemble import GradientBoostingRegressor
from sklearn.pipeline import Pipeline

from src.features.preprocessor import preprocessor


model_pipeline = Pipeline(
    steps=[
        ("preprocessor", preprocessor),
        (
            "model",
            GradientBoostingRegressor(
                random_state=42,
            ),
        ),
    ]
)