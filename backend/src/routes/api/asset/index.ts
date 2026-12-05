import os from "os";
import multer from 'multer';
import { Router } from "express";
import { authMiddleware } from "../../../middlewares/authMiddlewares.js";
import path from "path";
import { uploadAssetHandler } from "../../../handlers/assetHandlers.js";

const app = Router();

const assetsMulter = multer({
    dest: path.join(os.tmpdir(), "my-chat-app/assets"),
    limits: {
        fileSize: 10 * 1024 * 1024,
    }
});

app.use('/', authMiddleware);
app.post("/", assetsMulter.single('asset'), uploadAssetHandler);

export default app;
