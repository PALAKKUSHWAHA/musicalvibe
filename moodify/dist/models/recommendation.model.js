"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const recommendationSchema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    mood: {
        type: String,
        required: true,
    },
    recommendations: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: 'Track',
        },
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: 'Podcast',
        },
    ],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});
const Recommendation = (0, mongoose_1.model)('Recommendation', recommendationSchema);
exports.default = Recommendation;
