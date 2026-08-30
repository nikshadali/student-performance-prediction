import { useFormContext } from "react-hook-form";

import type { PredictionFormData } from "../schemas/prediction.schema";

export function AcademicPerformance() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PredictionFormData>();

  return (
    <section>
      <h2>Academic Performance</h2>

      <div>
        <label htmlFor="studytime">Weekly Study Time</label>

        <select
          id="studytime"
          {...register("studytime", { valueAsNumber: true })}
        >
          <option value="">Select study time</option>
          <option value="1">Less than 2 hours</option>
          <option value="2">2–5 hours</option>
          <option value="3">5–10 hours</option>
          <option value="4">More than 10 hours</option>
        </select>

        {errors.studytime && <p>{errors.studytime.message}</p>}
      </div>

      <div>
        <label htmlFor="failures">Previous Class Failures</label>

        <input
          id="failures"
          type="number"
          min="0"
          max="3"
          {...register("failures", { valueAsNumber: true })}
        />

        {errors.failures && <p>{errors.failures.message}</p>}
      </div>

      <div>
        <label htmlFor="G1">First Period Grade (G1)</label>

        <input
          id="G1"
          type="number"
          min="0"
          max="20"
          {...register("G1", { valueAsNumber: true })}
        />

        {errors.G1 && <p>{errors.G1.message}</p>}
      </div>

      <div>
        <label htmlFor="G2">Second Period Grade (G2)</label>

        <input
          id="G2"
          type="number"
          min="0"
          max="20"
          {...register("G2", { valueAsNumber: true })}
        />

        {errors.G2 && <p>{errors.G2.message}</p>}
      </div>
    </section>
  );
}