import { Router } from 'express';
import { statsController } from './stats.controller';

export const statsRouter: Router = Router();

statsRouter.get('/', (req, res) => statsController.getStats(req, res));
