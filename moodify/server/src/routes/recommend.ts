import { Router, Request, Response } from 'express';
import { recommendController } from '../controllers/recommendController';

const router = Router();

// Route to get recommendations based on mood
router.post('/mood', (req: Request, res: Response) => recommendController.getRecommendations(req, res));

// Route to get personalized recommendations (reuses the same controller method)
router.post('/personalized', (req: Request, res: Response) => recommendController.getRecommendations(req, res));

export default router;