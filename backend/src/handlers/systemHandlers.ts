import { type Request, type Response } from "express";

export const healthHandler = async (req: Request, res: Response): Promise<void> => {
    res.status(200).json({ status: "success", message: "OK" });
}