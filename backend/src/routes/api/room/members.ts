import { type Response, type Request } from "express";
import { roomMembersRepository } from "../../../repository.js";

export const getRoomMemebersHandler = async (req: Request, res: Response): Promise<void> => {
    const roomId = req.params.room_id as string;

    let roomMembers = await roomMembersRepository.getMembersByRoomId(roomId);
    if (!roomMembers) {
        res.status(200).json({ status: 'error', message: 'Room does not exist' });
    }

    res.status(200).json({
        status: 'success',
        data: roomMembers,
    });
}