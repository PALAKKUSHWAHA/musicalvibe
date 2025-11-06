import { Job } from 'bull';
import { mlService } from '../services/mlService';
import { logger } from '../utils/logger';

export const retrainRecommendations = async (job: Job) => {
    try {
        logger.info('Retraining recommendation models started.');

        // Call the ML service to retrain the model
        await mlService.retrainModel();

        logger.info('Retraining recommendation models completed successfully.');
    } catch (error) {
        logger.error('Error retraining recommendation models:', error);
        throw error;
    }
};