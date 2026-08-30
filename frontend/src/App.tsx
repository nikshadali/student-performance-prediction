import { PredictionForm } from "./features/prediction/components/PredictionForm";

function App() {
  return (
    <main className="app">
      <div className="container">
        <header className="hero">
          <div className="hero-icon">🎓</div>

          <div>
            <h1>Student Performance Predictor</h1>

            <p>
              Predict a student's final grade using machine learning.
            </p>
          </div>
        </header>

        <PredictionForm />
      </div>
    </main>
  );
}

export default App;