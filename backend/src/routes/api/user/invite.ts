import { type Response, type Request } from "express";
import { friendsRepository } from "../../../repository.js";

export const addFriendHandler = async (req: Request, res: Response): Promise<void> => { 
    let user_id = req.userSession!.user_id!;
    let { friend_id } = req.body;

    let data = await friendsRepository.addFriend(user_id, friend_id);
    
    res.status(200).json({ status:'success', message:'Invite sent', data });
}