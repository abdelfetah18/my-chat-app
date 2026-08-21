import { type Response, type Request } from "express";
import { usersRepository } from "../../../repository.js";

export const updaetUserHandler = async (req: Request, res: Response): Promise<void> => {
    let user_info = req.userSession!;
    let { username, bio } = req.body;

    let user = await usersRepository.updateUser(user_info.user_id!, { username, bio });

    res.status(200).json({ status: 'success', message: 'user info updated successfuly!', data: user });
}