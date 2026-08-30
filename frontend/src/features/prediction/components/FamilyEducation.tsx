import { useFormContext } from "react-hook-form";

import type { PredictionFormData } from "../schemas/prediction.schema";

export function FamilyEducation() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PredictionFormData>();

  return (
    <section>
      <h2>Family & Education</h2>

      <div>
        <label htmlFor="Medu">Mother's Education</label>

        <select id="Medu" {...register("Medu", { valueAsNumber: true })}>
          <option value="">Select level</option>
          <option value="0">None</option>
          <option value="1">Primary education</option>
          <option value="2">5th to 9th grade</option>
          <option value="3">Secondary education</option>
          <option value="4">Higher education</option>
        </select>

        {errors.Medu && <p>{errors.Medu.message}</p>}
      </div>

      <div>
        <label htmlFor="Fedu">Father's Education</label>

        <select id="Fedu" {...register("Fedu", { valueAsNumber: true })}>
          <option value="">Select level</option>
          <option value="0">None</option>
          <option value="1">Primary education</option>
          <option value="2">5th to 9th grade</option>
          <option value="3">Secondary education</option>
          <option value="4">Higher education</option>
        </select>

        {errors.Fedu && <p>{errors.Fedu.message}</p>}
      </div>

      <div>
        <label htmlFor="Mjob">Mother's Job</label>

        <select id="Mjob" {...register("Mjob")}>
          <option value="">Select job</option>
          <option value="teacher">Teacher</option>
          <option value="health">Health</option>
          <option value="services">Services</option>
          <option value="at_home">At home</option>
          <option value="other">Other</option>
        </select>

        {errors.Mjob && <p>{errors.Mjob.message}</p>}
      </div>

      <div>
        <label htmlFor="Fjob">Father's Job</label>

        <select id="Fjob" {...register("Fjob")}>
          <option value="">Select job</option>
          <option value="teacher">Teacher</option>
          <option value="health">Health</option>
          <option value="services">Services</option>
          <option value="at_home">At home</option>
          <option value="other">Other</option>
        </select>

        {errors.Fjob && <p>{errors.Fjob.message}</p>}
      </div>

      <div>
        <label htmlFor="reason">Reason for Choosing School</label>

        <select id="reason" {...register("reason")}>
          <option value="">Select reason</option>
          <option value="home">Close to home</option>
          <option value="reputation">School reputation</option>
          <option value="course">Course preference</option>
          <option value="other">Other</option>
        </select>

        {errors.reason && <p>{errors.reason.message}</p>}
      </div>

      <div>
        <label htmlFor="guardian">Guardian</label>

        <select id="guardian" {...register("guardian")}>
          <option value="">Select guardian</option>
          <option value="mother">Mother</option>
          <option value="father">Father</option>
          <option value="other">Other</option>
        </select>

        {errors.guardian && <p>{errors.guardian.message}</p>}
      </div>

      <div>
        <label htmlFor="higher">Wants Higher Education?</label>

        <select id="higher" {...register("higher")}>
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>

        {errors.higher && <p>{errors.higher.message}</p>}
      </div>

      <div>
        <label htmlFor="nursery">Attended Nursery School?</label>

        <select id="nursery" {...register("nursery")}>
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>

        {errors.nursery && <p>{errors.nursery.message}</p>}
      </div>
    </section>
  );
}