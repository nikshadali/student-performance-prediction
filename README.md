# Student Performance Prediction

A full-stack machine learning application that predicts a student's
final grade (`G3`) from academic, demographic, family, lifestyle, and
school-related information.

The project includes a trained **Gradient Boosting Regressor**, a
**FastAPI** backend, and a **React + TypeScript + Vite** frontend.

## Live Demo

-   Frontend:
    https://student-performance-prediction-eight-lemon.vercel.app
-   Backend API:
    https://student-performance-prediction-4p6f.onrender.com
-   API Docs:
    https://student-performance-prediction-4p6f.onrender.com/docs
-   GitHub: https://github.com/nikshadali/student-performance-prediction

## Overview

The application collects 32 student-related input features and sends
them to the FastAPI `/predict` endpoint.

The backend validates the request with Pydantic, creates a
`StudentInput` object, passes it to `PredictionService`, and uses the
saved scikit-learn pipeline to generate the final-grade prediction.

## Architecture

``` text
React + TypeScript + Vite
        |
        | POST /predict
        v
FastAPI
        |
Pydantic Validation
        |
StudentInput
        |
PredictionService
        |
Scikit-learn Pipeline
        |
GradientBoostingRegressor
        |
Predicted G3 Grade
```

## Machine Learning

### Dataset

-   Rows: **395**
-   Original columns: **32**
-   Target: **G3**
-   Processed features: **58**
-   Prediction scale: **0--20**

Categorical features are transformed with one-hot encoding and numerical
features are handled through the preprocessing pipeline.

### Model

The application uses:

``` python
GradientBoostingRegressor(random_state=42)
```

The preprocessing and model are stored together in a scikit-learn
`Pipeline`, so prediction uses the same preprocessing logic as training.

### Final Test Results

  Metric     Result
  -------- --------
  MAE        1.1504
  RMSE       1.9819
  R²         0.8084

An R² of approximately 0.81 means the model explains about 81% of the
variance in the held-out test data.

## Backend

### Technologies

-   Python
-   FastAPI
-   Pydantic
-   scikit-learn
-   pandas
-   NumPy
-   joblib
-   Uvicorn
-   uv

### API

``` http
POST /predict
```

Example response:

``` json
{
  "predicted_final_grade": 16.79
}
```

### Validation Flow

``` text
API Request
    ↓
Pydantic Validation
    ↓
StudentInput
    ↓
PredictionService
    ↓
ML Pipeline
    ↓
Prediction
```

## Frontend

### Technologies

-   React
-   TypeScript
-   Vite
-   React Hook Form
-   Zod
-   Axios
-   CSS

### Features

-   32-field student prediction form
-   Client-side validation
-   Loading state
-   API error state
-   Result-focused UX
-   Prediction shown out of 20
-   New Prediction / Try Again flow
-   Production API URL through environment variables

## Environment Variables

Create `.env` in the frontend:

``` env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Production uses the deployed Render API URL.

Do not commit `.env` files containing local or secret configuration. Use
`.env.example` to document required variables.

## Local Development

### Backend

From the project root:

``` bash
uv sync
uv run uvicorn backend.app.main:app --reload
```

API:

``` text
http://127.0.0.1:8000
```

Swagger:

``` text
http://127.0.0.1:8000/docs
```

### Frontend

``` bash
cd frontend
npm install
npm run dev
```

The Vite development server normally runs at:

``` text
http://localhost:5173
```

## Project Structure

``` text
student-performance-prediction/
│
├── backend/
│   └── app/
│       ├── main.py
│       └── schemas.py
│
├── data/
├── frontend/
├── models/
├── src/
│   ├── models/
│   └── services/
│
├── main.py
├── pyproject.toml
├── uv.lock
├── .python-version
├── .gitignore
└── README.md
```

## Deployment

### Backend

Deployed on **Render**.

``` bash
uv run uvicorn backend.app.main:app --host 0.0.0.0 --port $PORT
```

### Frontend

Deployed on **Vercel**.

The production frontend points to the Render API through:

``` env
VITE_API_BASE_URL=https://student-performance-prediction-4p6f.onrender.com
```

FastAPI CORS allows the production Vercel origin.

## What I Learned

This project covers the complete ML application workflow:

-   Data preprocessing
-   Numerical and categorical features
-   One-hot encoding
-   Train/test splitting
-   Regression metrics
-   Gradient Boosting
-   Hyperparameter tuning
-   Cross-validation
-   Model serialization with joblib
-   ML pipelines
-   Pydantic validation
-   FastAPI
-   Service-layer architecture
-   React form handling
-   Zod validation
-   Environment variables
-   CORS
-   Production deployment
-   Frontend-to-ML API integration

## Future Improvements

-   Refactor reusable form components
-   Improve validation messages
-   Improve loading and result animations
-   Add prediction history
-   Add model performance visualizations
-   Add feature importance / explainability
-   Improve mobile UX
-   Add authentication
-   Add automated tests
-   Improve API error handling
-   Add CI/CD

## License

This project is intended for educational and portfolio purposes.
