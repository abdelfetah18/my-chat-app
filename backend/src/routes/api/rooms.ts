import { type Response, type Request } from "express";
import { roomsRepository } from "../../repository.js";

export const getRoomsHandler = async (req: Request, res: Response): Promise<void> => {
    let userSession = req.userSession!;
    const rooms = await roomsRepository.getRooms(userSession.user_id!);
    res.status(200).json({
        status: 'success',
        data: rooms
    });
}