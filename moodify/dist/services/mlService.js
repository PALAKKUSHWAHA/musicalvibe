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
exports.updateRecommendations = exports.generateRecommendations = void 0;
const recommendation_model_1 = require("../models/recommendation.model");
const spotifyService_1 = require("./spotifyService");
const features_1 = require("../../ml/src/features");
const train_1 = require("../../ml/src/train");
const generateRecommendations = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const userPreferences = yield (0, spotifyService_1.getUserPreferences)(userId);
    const userFeatures = (0, features_1.extractFeatures)(userPreferences);
    const model = yield (0, train_1.trainModel)();
    const recommendations = yield (0, train_1.predict)(model, userFeatures);
    return recommendations;
});
exports.generateRecommendations = generateRecommendations;
const updateRecommendations = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const recommendations = yield (0, exports.generateRecommendations)(userId);
    yield recommendation_model_1.Recommendation.updateMany({ userId }, { $set: { recommendations } });
});
exports.updateRecommendations = updateRecommendations;
