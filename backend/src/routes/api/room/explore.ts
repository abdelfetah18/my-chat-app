import { type Response, type Request } from "express";
import { roomsRepository } from "../../../repository.js";

export const exploreRoomsHandler = async (req: Request, res: Response): Promise<void> => {
    const userSession = req.userSession!;
    const rooms = await roomsRepository.getExploreRooms(userSession.user_id!);

    res.status(200).json({ status: 'success', data: rooms });
}