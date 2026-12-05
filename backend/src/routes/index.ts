import { healthHandler } from '../handlers/systemHandlers.js';
import api from './api/index.js';
import { Router } from "express";

const app = Router();

app.use('/api/v1', api);
app.use('/api/health', healthHandler);

export default app;