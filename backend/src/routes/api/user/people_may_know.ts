import { type Response, type Request } from "express";
import { friendsRepository } from "../../../repository.js";

export const peopleMayKnowHandler = async (req: Request, res: Response): Promise<void> => {
    let userSession = req.userSession!;

    let peopleMayKnow = await friendsRepository.getPeopleMayKnow(userSession.user_id!);

    res.status(200).json({
        status: 'success',
        data: peopleMayKnow
    });
}