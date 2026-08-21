import { type Response, type Request } from "express";
import { roomsRepository } from "../../../repository.js";

export const getRoomByIdHandler = async (req: Request, res: Response): Promise<void> => {
    const roomId = req.params.room_id as string;

    let room = await roomsRepository.getRoom(roomId);
    if (!room) {
        res.status(200).json({ status: 'error', message: 'Room does not exist' });
    }

    res.status(200).json({
        status: 'success',
        data: room,
    });
}