import { z } from "zod";

export const loanSchema = z.object({

    fullName: z
        .string()
        .min(3, "Name must be at least 3 characters"),

    email: z
        .string()
        .email("Invalid email"),

    phone: z
        .string()
        .regex(/^[0-9]{10}$/, "Phone must be 10 digits"),

    city: z
        .string()
        .min(2, "City required"),

    state: z
        .string()
        .min(2),

    pincode: z
        .string()
        .regex(/^[0-9]{6}$/, "Invalid pincode")

});