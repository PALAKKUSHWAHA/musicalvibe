import * as fs from 'fs';
import * as path from 'path';
import { trainModel } from './mlService';
import { extractFeatures } from './features';

const dataFilePath = path.join(__dirname, 'data', 'trainingData.json');

async function loadData() {
    const data = await fs.promises.readFile(dataFilePath, 'utf-8');
    return JSON.parse(data);
}

async function train() {
    try {
        const trainingData = await loadData();
        const features = extractFeatures(trainingData);
        const model = await trainModel(features);
        console.log('Model trained successfully:', model);
    } catch (error) {
        console.error('Error during training:', error);
    }
}

train();