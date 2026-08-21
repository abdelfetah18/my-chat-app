import { type Response, type Request } from "express";
import { usersRepository } from "../../../repository.js";

export const getCurrentUserHandler = async (req: Request, res: Response): Promise<void> => {
    let user_info = req.userSession!;
    let user = await usersRepository.getUser(user_info.user_id!);

    res.status(200).json({
        status: 'success',
        data: user
    });
}