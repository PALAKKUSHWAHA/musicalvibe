import { Recommendation } from '../models/recommendation.model';
import { User } from '../models/user.model';
import { Track } from '../models/track.model';
import { Podcast } from '../models/podcast.model';
import { getUserPreferences } from './spotifyService';
import { extractFeatures } from '../../ml/src/features';
import { trainModel, predict } from '../../ml/src/train';

export const generateRecommendations = async (userId: string): Promise<Recommendation[]> => {
    const userPreferences = await getUserPreferences(userId);
    const userFeatures = extractFeatures(userPreferences);

    const model = await trainModel();
    const recommendations = await predict(model, userFeatures);

    return recommendations;
};

export const updateRecommendations = async (userId: string): Promise<void> => {
    const recommendations = await generateRecommendations(userId);
    await Recommendation.updateMany({ userId }, { $set: { recommendations } });
};