import jwt from 'jsonwebtoken';
import { type NextFunction, type Response, type Request } from 'express';

import { usersRepository } from '../repository.js';
import { env } from '../env.js';

export default function (req: Request, res: Response, next: NextFunction) {
    let protected_paths = ['/', '/home', '/explore', '/create_room', '/chat', '/rooms', '/friends', '/settings'];
    if (!protected_paths.includes(req.path)) {
        next();
        return;
    }

    const accessToken = req.headers.authorization;
    if (!accessToken) {
        if (req.path == "/") {
            res.redirect("/sign_in");
            return;
        }
        res.status(200).json({ status: 'error', message: "access_token is missing." });
        return;
    }

    jwt.verify(accessToken, env.JWT_KEY, { algorithms: ['HS256'] }, (error, data) => {
        if (error) {
            res.redirect("/sign_in");
            return;
        }

        req.userSession = data as UserSession;
        usersRepository.getUser(req.userSession.user_id!).then(user => {
            if (!user) {
                res.redirect("/sign_in");
                return;
            }
            next();
        }).catch(error => {
            console.error(error);
            res.redirect("/sign_in");
            return;
        });
    });
}