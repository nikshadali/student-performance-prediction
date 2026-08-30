import { useFormContext } from "react-hook-form";

import type { PredictionFormData } from "../schemas/prediction.schema";

export function StudentInformation() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PredictionFormData>();

  return (
    <section>
      <h2>Student Information</h2>

      <div>
        <label htmlFor="school">School</label>

        <select id="school" {...register("school")}>
          <option value="">Select school</option>
          <option value="GP">Gabriel Pereira (GP)</option>
          <option value="MS">Mousinho da Silveira (MS)</option>
        </select>

        {errors.school && <p>{errors.school.message}</p>}
      </div>

      <div>
        <label htmlFor="sex">Gender</label>

        <select id="sex" {...register("sex")}>
          <option value="">Select gender</option>
          <option value="F">Female</option>
          <option value="M">Male</option>
        </select>

        {errors.sex && <p>{errors.sex.message}</p>}
      </div>

      <div>
        <label htmlFor="age">Age</label>

        <input
          id="age"
          type="number"
          {...register("age", { valueAsNumber: true })}
        />

        {errors.age && <p>{errors.age.message}</p>}
      </div>

      <div>
        <label htmlFor="address">Address</label>

        <select id="address" {...register("address")}>
          <option value="">Select address</option>
          <option value="U">Urban</option>
          <option value="R">Rural</option>
        </select>

        {errors.address && <p>{errors.address.message}</p>}
      </div>

      <div>
        <label htmlFor="famsize">Family Size</label>

        <select id="famsize" {...register("famsize")}>
          <option value="">Select family size</option>
          <option value="LE3">≤ 3 members</option>
          <option value="GT3">&gt; 3 members</option>
        </select>

        {errors.famsize && <p>{errors.famsize.message}</p>}
      </div>

      <div>
        <label htmlFor="Pstatus">Parent Status</label>

        <select id="Pstatus" {...register("Pstatus")}>
          <option value="">Select parent status</option>
          <option value="T">Living together</option>
          <option value="A">Apart</option>
        </select>

        {errors.Pstatus && <p>{errors.Pstatus.message}</p>}
      </div>
    </section>
  );
}