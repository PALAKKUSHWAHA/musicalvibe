import { LanguageServiceClient } from '@google-cloud/language';
import { SentimentAnalysisResult } from '../types/index.d';

const client = new LanguageServiceClient();

export const analyzeSentiment = async (text: string): Promise<SentimentAnalysisResult> => {
    const document = {
        content: text,
        type: 'PLAIN_TEXT',
    };

    const [result] = await client.analyzeSentiment({ document });
    const sentiment = result.documentSentiment;

    return {
        score: sentiment.score,
        magnitude: sentiment.magnitude,
    };
};