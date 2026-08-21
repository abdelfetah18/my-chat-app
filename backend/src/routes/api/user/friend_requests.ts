import { type Response, type Request } from "express";
import { friendsRepository } from "../../../repository.js";

export const getFriendRequestsHandler = async (req: Request, res: Response): Promise<void> => {
    let user_info = req.userSession!;

    let friendRequests = await friendsRepository.getFriendRequests(user_info.user_id!);

    res.status(200).json({
        status: 'success',
        data: friendRequests
    });
}