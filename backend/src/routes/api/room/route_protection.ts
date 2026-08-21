import jwt from 'jsonwebtoken';
import { type NextFunction, type Response, type Request } from 'express';
import { env } from '../../../env.js';

export default (req: Request, res: Response, next: NextFunction) => {
    const accessToken = req.headers.authorization;
    if (!accessToken) {
        res.status(401).redirect('/sign_in');
        return;
    }

    jwt.verify(accessToken, env.JWT_KEY, { algorithms: ['HS256'] }, (error, data) => {
        if (error) {
            res.status(200).json({ status: 'error', error });
            return;
        }

        req.userSession = data as UserSession;
        next();
    });
} 