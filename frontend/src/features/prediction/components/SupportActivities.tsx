import { useFormContext } from "react-hook-form";

import type { PredictionFormData } from "../schemas/prediction.schema";

export function SupportActivities() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PredictionFormData>();

  return (
    <section>
      <h2>Support & Activities</h2>

      <div>
        <label htmlFor="schoolsup">Extra Educational Support</label>

        <select id="schoolsup" {...register("schoolsup")}>
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>

        {errors.schoolsup && <p>{errors.schoolsup.message}</p>}
      </div>

      <div>
        <label htmlFor="famsup">Family Educational Support</label>

        <select id="famsup" {...register("famsup")}>
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>

        {errors.famsup && <p>{errors.famsup.message}</p>}
      </div>

      <div>
        <label htmlFor="paid">Extra Paid Classes</label>

        <select id="paid" {...register("paid")}>
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>

        {errors.paid && <p>{errors.paid.message}</p>}
      </div>

      <div>
        <label htmlFor="activities">Extracurricular Activities</label>

        <select id="activities" {...register("activities")}>
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>

        {errors.activities && <p>{errors.activities.message}</p>}
      </div>

      <div>
        <label htmlFor="internet">Internet Access at Home</label>

        <select id="internet" {...register("internet")}>
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>

        {errors.internet && <p>{errors.internet.message}</p>}
      </div>
    </section>
  );
}