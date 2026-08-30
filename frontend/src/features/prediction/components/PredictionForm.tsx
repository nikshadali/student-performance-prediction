import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  predictionSchema,
  type PredictionFormData,
} from "../schemas/prediction.schema";

import { predictStudent } from "../api/prediction.api";

import { StudentInformation } from "./StudentInformation";
import { FamilyEducation } from "./FamilyEducation";
import { AcademicPerformance } from "./AcademicPerformance";
import { SupportActivities } from "./SupportActivities";
import { LifestylePersonal } from "./LifestylePersonal";
import { PredictionResult } from "./PredictionResult";

export function PredictionForm() {
  const [prediction, setPrediction] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<PredictionFormData>({
    resolver: zodResolver(predictionSchema),
  });

  const onSubmit = async (data: PredictionFormData) => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await predictStudent(data);

      setPrediction(result.predicted_final_grade);
    } catch (error) {
      console.error("Prediction failed:", error);

      setError(
        "Unable to generate prediction. Please make sure the server is running and try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewPrediction = () => {
    setPrediction(null);
    setError(null);
    form.reset();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // SUCCESS STATE
  if (prediction !== null) {
    return (
      <PredictionResult
        prediction={prediction}
        onNewPrediction={handleNewPrediction}
      />
    );
  }

  // ERROR STATE
  if (error !== null) {
    return (
      <section className="prediction-error-card">
        <h2>Prediction Failed</h2>

        <p>{error}</p>

        <button
          className="predict-button"
          type="button"
          onClick={handleNewPrediction}
        >
          Try Again
        </button>
      </section>
    );
  }

  return (
    <FormProvider {...form}>
      <form
        className="prediction-form"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <StudentInformation />

        <FamilyEducation />

        <AcademicPerformance />

        <SupportActivities />

        <LifestylePersonal />

        <button
          className="predict-button"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Predicting..." : "Predict Final Grade"}
        </button>
      </form>
    </FormProvider>
  );
}