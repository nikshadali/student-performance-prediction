import axios from "axios";

import type { PredictionFormData } from "../schemas/prediction.schema";
import type { PredictionResponse } from "../types/prediction.types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const predictStudent = async (
  data: PredictionFormData,
): Promise<PredictionResponse> => {
  const response = await apiClient.post<PredictionResponse>("/predict", data);

  return response.data;
};