import dotenv from 'dotenv';
dotenv.config();

export const env = {
    JWT_KEY: process.env.JWT_KEY!,
    PORT: process.env.PORT!,
    NODE_ENV: process.env.NODE_ENV!,
    SANITY_TOEKN: process.env.SANITY_TOEKN!,
};
