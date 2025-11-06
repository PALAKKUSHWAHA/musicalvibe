import { Router } from 'express';
import authRoutes from './auth';
import recommendRoutes from './recommend';
import spotifyRoutes from './spotify';

const router = Router();

router.use('/auth', authRoutes);
router.use('/recommend', recommendRoutes);
router.use('/spotify', spotifyRoutes);

export default router;
