import { Request, Response } from 'express';
import { spotifyService } from '../services/spotifyService';

class SpotifyController {
    async getTrackRecommendations(req: Request, res: Response) {
        const { mood } = req.body;

        try {
            const recommendations = await spotifyService.getRecommendationsByMood(mood);
            res.status(200).json(recommendations);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch recommendations' });
        }
    }

    async searchTracks(req: Request, res: Response) {
        const { query } = req.query;

        try {
            const tracks = await spotifyService.searchTracks(query);
            res.status(200).json(tracks);
        } catch (error) {
            res.status(500).json({ error: 'Failed to search tracks' });
        }
    }

    async getPodcastRecommendations(req: Request, res: Response) {
        const { mood } = req.body;

        try {
            const recommendations = await spotifyService.getPodcastRecommendationsByMood(mood);
            res.status(200).json(recommendations);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch podcast recommendations' });
        }
    }
}

export const spotifyController = new SpotifyController();