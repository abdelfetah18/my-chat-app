import { type NextFunction, type Response, type Request } from 'express';
import { verifyToken } from '../libs/utils/auth.js';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const bearerToken = req.headers.authorization;
    if (!bearerToken) {
        res.status(401).json({ status: "error", message: "Not authorized" });
        return;
    }

    const accessToken = bearerToken.slice("Bearer ".length);
    
    const payload = verifyToken(accessToken);
    if (!payload) {
        res.status(400).json({
            status: 'error',
            error: "Something went wrong"
        });
        return;
    }

    req.userSession = { access_token: accessToken, user: payload.user };
    next();
}