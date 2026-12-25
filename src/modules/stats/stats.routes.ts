import { Router } from 'express';
import { cacheControl } from '../../common/middlewares/cache.middleware.js';
import { CACHE_CONTROL } from '../../config/constants.js';
import { statsController } from './stats.controller.js';

export const statsRouter: Router = Router();

statsRouter.get('/', cacheControl(CACHE_CONTROL.STABLE), (req, res) =>
  statsController.getStats(req, res),
);
