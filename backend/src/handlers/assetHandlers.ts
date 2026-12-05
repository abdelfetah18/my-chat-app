import { type Response, type Request } from "express";
import { assetsRepository } from "../repository.js";

export const uploadAssetHandler = async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return;
        }

        const asset = await assetsRepository.uploadAsset(req.file.path);
        
        res.status(200).json({
            status: 'success',
            message: 'Asset uploaded successfully.',
            data: asset,
        });
    } catch (error) {
        console.log({ error })
        res.status(200).json({ status: "error", error, message: "Something went wrong!" });
    }
}
