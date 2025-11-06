"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const recommendController_1 = require("../controllers/recommendController");
const router = (0, express_1.Router)();
// Route to get recommendations based on mood
router.post('/mood', (req, res) => recommendController_1.recommendController.getRecommendations(req, res));
// Route to get personalized recommendations (reuses the same controller method)
router.post('/personalized', (req, res) => recommendController_1.recommendController.getRecommendations(req, res));
exports.default = router;
