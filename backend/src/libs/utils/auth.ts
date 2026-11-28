import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "../../env.js";

export function verifyToken(accessToken: string): jwt.JwtPayload | null {
    try {
        return jwt.verify(
            accessToken,
            env.JWT_KEY,
            {
                algorithms: ["HS256"],
                ignoreExpiration: false,
            }
        ) as JwtPayload;
    } catch (err) {
        console.error("verifyToken:", err);
        return null;
    }
};

export function generateToken(payload: any): string {
    return jwt.sign(
        payload,
        env.JWT_KEY,
        {
            algorithm: "HS256",
            expiresIn: 1000 * 60 * 60 * 24,
        }
    );
}