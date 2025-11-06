"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const spotifyController_1 = require("../controllers/spotifyController");
const router = (0, express_1.Router)();
// Route to get song recommendations based on mood (accepts :mood param or body)
router.get('/recommendations/mood/:mood', (req, res) => spotifyController_1.spotifyController.getTrackRecommendations(req, res));
// Route to search for a track or podcast
router.get('/search', (req, res) => spotifyController_1.spotifyController.searchTracks(req, res));
// Route to get track details (not implemented in controller) - placeholder
router.get('/track/:id', (req, res) => {
    res.status(501).json({ message: 'Not implemented' });
});
// Route to get podcast details (not implemented) - placeholder
router.get('/podcast/:id', (req, res) => {
    res.status(501).json({ message: 'Not implemented' });
});
exports.default = router;
