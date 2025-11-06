import { Router, Request, Response } from 'express';
import { spotifyController } from '../controllers/spotifyController';

const router = Router();

// Route to get song recommendations based on mood (accepts :mood param or body)
router.get('/recommendations/mood/:mood', (req: Request, res: Response) => spotifyController.getTrackRecommendations(req, res));

// Route to search for a track or podcast
router.get('/search', (req: Request, res: Response) => spotifyController.searchTracks(req, res));

// Route to get track details (not implemented in controller) - placeholder
router.get('/track/:id', (req: Request, res: Response) => {
	res.status(501).json({ message: 'Not implemented' });
});

// Route to get podcast details (not implemented) - placeholder
router.get('/podcast/:id', (req: Request, res: Response) => {
	res.status(501).json({ message: 'Not implemented' });
});

export default router;