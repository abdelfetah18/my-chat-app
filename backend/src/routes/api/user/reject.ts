import { type Response, type Request } from "express";
import { friendsRepository } from "../../../repository.js";

export const rejectFriendRequestHandler = async (req: Request, res: Response): Promise<void> => {
     let { friend_id } = req.body;
    let data = await friendsRepository.rejectFriend(friend_id);
    res.status(200).json({ status:'success',message:'user rejected successfuly!',data });
}