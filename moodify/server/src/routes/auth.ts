import { Router, Request, Response } from 'express';
import authController from '../controllers/authController';
import authMiddleware from '../middleware/authMiddleware';

const router = Router();

// Route for user registration
router.post('/register', (req: Request, res: Response) => authController.register(req, res));

// Route for user login
router.post('/login', (req: Request, res: Response) => authController.login(req, res));

// Route for getting user profile, protected by authentication middleware
router.get('/profile', authMiddleware, (req: Request, res: Response) => {
	// authMiddleware attaches `user` to req when token is valid
	res.json({ user: (req as any).user || null });
});

export default router;