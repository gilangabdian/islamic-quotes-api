import { Router } from 'express';
import { cacheControl } from '../../common/middlewares/cache.middleware';
import { CACHE_CONTROL } from '../../config/constants';
import { statsController } from './stats.controller';

export const statsRouter: Router = Router();

statsRouter.get('/', cacheControl(CACHE_CONTROL.STABLE), (req, res) =>
  statsController.getStats(req, res),
);
