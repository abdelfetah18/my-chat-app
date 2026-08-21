import { type NextFunction, type Response, type Request } from "express";
import jwt from 'jsonwebtoken';
import { roomsRepository } from "../../repository.js";
import { env } from "../../env.js";

export default (req: Request, res: Response, next: NextFunction) => {
    const accessToken = req.headers.authorization;
    if (!accessToken) {
        res.status(200).json({ status: 'error', message: "access_token is missing." });
        return;
    }

    jwt.verify(accessToken, env.JWT_KEY, { algorithms: ['HS256'] }, (error, data) => {
        if (error) {
            res.status(200).json({ status: 'error', error });
            return;
        }

        req.userSession = data as UserSession;

        // TODO: Prevent unauthorized access to the room like when the user is not a member.
        roomsRepository.getRoom(req.params.room_id as string).then((room) => {
            if (room) {
                next();
                return;
            }

            res.status(200).json({ status: 'error', message: "You are not a member!" });
        }).catch((error) => {
            res.status(200).json({ status: 'error', error });
        })
    });
}