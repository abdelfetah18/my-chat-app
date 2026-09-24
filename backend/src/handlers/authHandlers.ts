import { usersRepository, usersSessionsRepository } from "../repository.js";
import { type Response, type Request } from "express";
import bcrypt from "bcrypt";
import { userCredentialsSchema } from "../zod-schemas/user-credentials.js";
import z from "zod";
import { signUpFormSchema } from "../zod-schemas/signup-form.js";

export const signInHandler = async (req: Request, res: Response): Promise<void> => {
    const result = userCredentialsSchema.safeParse(req.body);
    if (!result.success) {
        const errors = z.treeifyError(result.error);

        res.status(400).json({
            message: "Invalid body",
            errors: {
                username: errors.properties?.username?.errors || [],
                password: errors.properties?.password?.errors || [],
            },
        });
        return;
    }

    const { username, password } = result.data;
    const userSession = await usersSessionsRepository.signIn({ username, password });
    if (!userSession.access_token) {
        res.status(400).json({ status: "error", message: "Bad credentials" });
    }

    res.status(200).json({ status: "success", message: "Sign in success", data: userSession });
}

export const signUpHandler = async (req: Request, res: Response): Promise<void> => {
    const result = signUpFormSchema.safeParse(req.body);
    if (!result.success) {
        const errors = z.treeifyError(result.error);

        res.status(400).json({
            message: "Invalid body",
            errors: {
                username: errors.properties?.username?.errors || [],
                email: errors.properties?.email?.errors || [],
                password: errors.properties?.password?.errors || [],
            },
        });
        return;
    }

    const { username, email, password } = result.data;

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await usersSessionsRepository.signUp({ username, password: hashedPassword, email });

    res.status(200).json({ status: 'success', message: 'Sign up success', data: user });
}
