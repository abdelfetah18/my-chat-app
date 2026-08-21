import api from './api/index.js';
import { Router } from "express";

const app = Router();

app.use('/api/v1', api);

export default app;