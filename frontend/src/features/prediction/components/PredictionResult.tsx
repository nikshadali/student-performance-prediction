interface PredictionResultProps {
  prediction: number;
  onNewPrediction: () => void;
}

function getPerformanceLevel(prediction: number) {
  if (prediction >= 16) {
    return "Strong predicted performance";
  }

  if (prediction >= 12) {
    return "Good predicted performance";
  }

  if (prediction >= 10) {
    return "Average predicted performance";
  }

  return "Needs improvement";
}

export function PredictionResult({
  prediction,
  onNewPrediction,
}: PredictionResultProps) {
  const performanceLevel = getPerformanceLevel(prediction);

  const progress = Math.min(Math.max((prediction / 20) * 100, 0), 100);

  return (
    <section className="prediction-result">
      <p className="prediction-result-label">
        Predicted Final Grade
      </p>

      <div className="prediction-result-value">
        {prediction.toFixed(2)}
        <span>/20</span>
      </div>

      <p className="prediction-performance">
        {performanceLevel}
      </p>

      <div className="prediction-progress">
        <div
          className="prediction-progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="prediction-result-description">
        Based on the information provided, our machine learning
        model estimates a final grade of {prediction.toFixed(2)}
        out of 20.
      </p>

      <button
        className="predict-button"
        type="button"
        onClick={onNewPrediction}
      >
        New Prediction
      </button>
    </section>
  );
}