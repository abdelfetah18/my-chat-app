import * as z from "zod";

export const signUpFormSchema = z.object({
    username: z.string().nonempty("Username is required"),
    email: z.email().nonempty("Email is required"),
    password: z.string().nonempty("Password is required"),
});

export type SignUpForm = z.infer<typeof signUpFormSchema>;
