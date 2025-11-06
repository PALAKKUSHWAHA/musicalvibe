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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRecommendations = exports.getTrackDetails = exports.searchTracks = exports.getAccessToken = void 0;
const axios_1 = __importDefault(require("axios"));
const SPOTIFY_API_BASE_URL = 'https://api.spotify.com/v1';
const getAccessToken = (clientId, clientSecret) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield axios_1.default.post('https://accounts.spotify.com/api/token', null, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic ' + Buffer.from(`${clientId}:${clientSecret}`).toString('base64'),
        },
        params: {
            grant_type: 'client_credentials',
        },
    });
    return response.data.access_token;
});
exports.getAccessToken = getAccessToken;
const searchTracks = (accessToken, query) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield axios_1.default.get(`${SPOTIFY_API_BASE_URL}/search`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        },
        params: {
            q: query,
            type: 'track',
        },
    });
    return response.data.tracks.items;
});
exports.searchTracks = searchTracks;
const getTrackDetails = (accessToken, trackId) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield axios_1.default.get(`${SPOTIFY_API_BASE_URL}/tracks/${trackId}`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        },
    });
    return response.data;
});
exports.getTrackDetails = getTrackDetails;
const getRecommendations = (accessToken, seedTracks, mood) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield axios_1.default.get(`${SPOTIFY_API_BASE_URL}/recommendations`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        },
        params: {
            seed_tracks: seedTracks.join(','),
            mood: mood,
        },
    });
    return response.data.tracks;
});
exports.getRecommendations = getRecommendations;
