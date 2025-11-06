"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.recommendController = void 0;
const nlpService_1 = require("../services/nlpService");
const mlService_1 = require("../services/mlService");
const recommendation_model_1 = require("../models/recommendation.model");
class RecommendController {
    getRecommendations(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { mood } = req.body;
                // Perform sentiment analysis on the mood input
                const sentiment = yield nlpService_1.nlpService.analyzeSentiment(mood);
                // Get personalized recommendations based on sentiment
                const recommendations = yield mlService_1.mlService.getPersonalizedRecommendations(sentiment);
                res.status(200).json(recommendations);
            }
            catch (error) {
                console.error('Error getting recommendations:', error);
                res.status(500).json({ message: 'Internal server error' });
            }
        });
    }
    saveRecommendation(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const recommendationData = req.body;
                const newRecommendation = new recommendation_model_1.Recommendation(recommendationData);
                yield newRecommendation.save();
                res.status(201).json(newRecommendation);
            }
            catch (error) {
                console.error('Error saving recommendation:', error);
                res.status(500).json({ message: 'Internal server error' });
            }
        });
    }
}
exports.recommendController = new RecommendController();
