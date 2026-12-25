import { Router } from 'express';
import { healthController } from './health.controller.js';

export const healthRouter: Router = Router();

healthRouter.get('/', (req, res) => healthController.getReadiness(req, res));
