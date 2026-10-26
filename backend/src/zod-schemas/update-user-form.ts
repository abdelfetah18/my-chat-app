import * as z from "zod";

export const updateUserFormSchema = z.object({
    username: z.string().nonempty("Username is required"),
    bio: z.string().nonempty("Bio is required"),
    profileImageId: z.string().optional(),
    coverImageId: z.string().optional(),
});

export type UpdateUserForm = z.infer<typeof updateUserFormSchema>;
