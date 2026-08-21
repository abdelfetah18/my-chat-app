import { type Response, type Request } from "express";
import { usersRepository } from "../../../repository.js";


export default async (req: Request, res: Response) => {
    try {
        let file_path = './' + req.file?.path;
        let user_info = req.userSession!;

        let asset = await usersRepository.uploadProfileImage(user_info.user_id!, file_path);

        res.setHeader('Access-Control-Allow-Origin', '*');
        res.status(200).json({ status: 'success', message: 'Uploaded successfuly!', data: asset });
    } catch (error) {
        res.status(200).json({ status: "error", error, message: "Something went wrong!" });
    }
}