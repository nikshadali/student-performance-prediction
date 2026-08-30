import { useFormContext } from "react-hook-form";

import type { PredictionFormData } from "../schemas/prediction.schema";

export function LifestylePersonal() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PredictionFormData>();

  return (
    <section>
      <h2>Lifestyle & Personal Information</h2>

      <div>
        <label htmlFor="traveltime">Travel Time to School</label>

        <select
          id="traveltime"
          {...register("traveltime", { valueAsNumber: true })}
        >
          <option value="">Select travel time</option>
          <option value="1">Less than 15 minutes</option>
          <option value="2">15–30 minutes</option>
          <option value="3">30–60 minutes</option>
          <option value="4">More than 60 minutes</option>
        </select>

        {errors.traveltime && <p>{errors.traveltime.message}</p>}
      </div>

      
      <div>
        <label htmlFor="romantic">Romantic Relationship</label>

        <select id="romantic" {...register("romantic")}>
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>

        {errors.romantic && <p>{errors.romantic.message}</p>}
      </div>

      <div>
        <label htmlFor="famrel">Family Relationship Quality</label>

        <select
          id="famrel"
          {...register("famrel", { valueAsNumber: true })}
        >
          <option value="">Select</option>
          <option value="1">Very bad</option>
          <option value="2">Bad</option>
          <option value="3">Average</option>
          <option value="4">Good</option>
          <option value="5">Very good</option>
        </select>

        {errors.famrel && <p>{errors.famrel.message}</p>}
      </div>

      <div>
        <label htmlFor="freetime">Free Time After School</label>

        <select
          id="freetime"
          {...register("freetime", { valueAsNumber: true })}
        >
          <option value="">Select</option>
          <option value="1">Very low</option>
          <option value="2">Low</option>
          <option value="3">Average</option>
          <option value="4">High</option>
          <option value="5">Very high</option>
        </select>

        {errors.freetime && <p>{errors.freetime.message}</p>}
      </div>

      <div>
        <label htmlFor="goout">Going Out With Friends</label>

        <select
          id="goout"
          {...register("goout", { valueAsNumber: true })}
        >
          <option value="">Select</option>
          <option value="1">Very low</option>
          <option value="2">Low</option>
          <option value="3">Average</option>
          <option value="4">High</option>
          <option value="5">Very high</option>
        </select>

        {errors.goout && <p>{errors.goout.message}</p>}
      </div>

      <div>
        <label htmlFor="Dalc">Workday Alcohol Consumption</label>

        <select
          id="Dalc"
          {...register("Dalc", { valueAsNumber: true })}
        >
          <option value="">Select</option>
          <option value="1">Very low</option>
          <option value="2">Low</option>
          <option value="3">Average</option>
          <option value="4">High</option>
          <option value="5">Very high</option>
        </select>

        {errors.Dalc && <p>{errors.Dalc.message}</p>}
      </div>

      <div>
        <label htmlFor="Walc">Weekend Alcohol Consumption</label>

        <select
          id="Walc"
          {...register("Walc", { valueAsNumber: true })}
        >
          <option value="">Select</option>
          <option value="1">Very low</option>
          <option value="2">Low</option>
          <option value="3">Average</option>
          <option value="4">High</option>
          <option value="5">Very high</option>
        </select>

        {errors.Walc && <p>{errors.Walc.message}</p>}
      </div>

      <div>
        <label htmlFor="health">Current Health Status</label>

        <select
          id="health"
          {...register("health", { valueAsNumber: true })}
        >
          <option value="">Select</option>
          <option value="1">Very bad</option>
          <option value="2">Bad</option>
          <option value="3">Average</option>
          <option value="4">Good</option>
          <option value="5">Very good</option>
        </select>

        {errors.health && <p>{errors.health.message}</p>}
      </div>

      <div>
        <label htmlFor="absences">Number of Absences</label>

        <input
          id="absences"
          type="number"
          min="0"
          {...register("absences", { valueAsNumber: true })}
        />

        {errors.absences && <p>{errors.absences.message}</p>}
      </div>
    </section>
  );
}