import * as z from "zod";

export const userCredentialsSchema = z.object({
    username: z.string().nonempty("Username is required"),
    password: z.string().nonempty("Password is required"),
});

export type UserCredentials = z.infer<typeof userCredentialsSchema>;
