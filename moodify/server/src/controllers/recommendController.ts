import { Request, Response } from 'express';
import { nlpService } from '../services/nlpService';
import { mlService } from '../services/mlService';
import { Recommendation } from '../models/recommendation.model';

class RecommendController {
    async getRecommendations(req: Request, res: Response) {
        try {
            const { mood } = req.body;

            // Perform sentiment analysis on the mood input
            const sentiment = await nlpService.analyzeSentiment(mood);

            // Get personalized recommendations based on sentiment
            const recommendations = await mlService.getPersonalizedRecommendations(sentiment);

            res.status(200).json(recommendations);
        } catch (error) {
            console.error('Error getting recommendations:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    async saveRecommendation(req: Request, res: Response) {
        try {
            const recommendationData = req.body;

            const newRecommendation = new Recommendation(recommendationData);
            await newRecommendation.save();

            res.status(201).json(newRecommendation);
        } catch (error) {
            console.error('Error saving recommendation:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}

export const recommendController = new RecommendController();