import { z } from "zod";

export const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  maidenName: z.string().optional().or(z.literal("")),

  birthDate: z
    .string()
    .min(1, "Date of birth is required")
    .refine(
      (val) => !isNaN(Date.parse(val)),
      "Date of birth must be a valid date"
    ),

  age: z.number().nonnegative().optional(),
  image: z.string().optional(),
});

export type ProfileFormData = z.infer<typeof profileSchema>;
