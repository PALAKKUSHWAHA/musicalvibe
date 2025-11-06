"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const defaultConfig = {
    port: process.env.PORT || 5000,
    db: {
        uri: process.env.DB_URI || 'mongodb://localhost:27017/moodify',
    },
    spotify: {
        clientId: process.env.SPOTIFY_CLIENT_ID || '',
        clientSecret: process.env.SPOTIFY_CLIENT_SECRET || '',
        redirectUri: process.env.SPOTIFY_REDIRECT_URI || 'http://localhost:5000/auth/spotify/callback',
    },
    nlp: {
        apiKey: process.env.NLP_API_KEY || '',
    },
    ml: {
        modelPath: process.env.ML_MODEL_PATH || './ml/models',
    },
};
exports.default = defaultConfig;
