import { z } from "zod";

export const predictionSchema = z.object({
  school: z.string().min(1, "School is required"),
  sex: z.string().min(1, "Gender is required"),
  age: z.number().min(15).max(22),

  address: z.string().min(1, "Address is required"),
  famsize: z.string().min(1, "Family size is required"),
  Pstatus: z.string().min(1, "Parent status is required"),

  Medu: z.number().min(0).max(4),
  Fedu: z.number().min(0).max(4),

  Mjob: z.string().min(1, "Mother's job is required"),
  Fjob: z.string().min(1, "Father's job is required"),

  reason: z.string().min(1, "Reason is required"),
  guardian: z.string().min(1, "Guardian is required"),

  traveltime: z.number().min(1).max(4),
  studytime: z.number().min(1).max(4),
  failures: z.number().min(0).max(3),

  schoolsup: z.string().min(1),
  famsup: z.string().min(1),
  paid: z.string().min(1),
  activities: z.string().min(1),
  nursery: z.string().min(1),
  higher: z.string().min(1),
  internet: z.string().min(1),
  romantic: z.string().min(1),

  famrel: z.number().min(1).max(5),
  freetime: z.number().min(1).max(5),
  goout: z.number().min(1).max(5),
  Dalc: z.number().min(1).max(5),
  Walc: z.number().min(1).max(5),
  health: z.number().min(1).max(5),

  absences: z.number().min(0),

  G1: z.number().min(0).max(20),
  G2: z.number().min(0).max(20),
});

export type PredictionFormData = z.infer<typeof predictionSchema>;