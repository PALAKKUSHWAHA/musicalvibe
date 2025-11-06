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
exports.retrainRecommendations = void 0;
const mlService_1 = require("../services/mlService");
const logger_1 = require("../utils/logger");
const retrainRecommendations = (job) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        logger_1.logger.info('Retraining recommendation models started.');
        // Call the ML service to retrain the model
        yield mlService_1.mlService.retrainModel();
        logger_1.logger.info('Retraining recommendation models completed successfully.');
    }
    catch (error) {
        logger_1.logger.error('Error retraining recommendation models:', error);
        throw error;
    }
});
exports.retrainRecommendations = retrainRecommendations;
