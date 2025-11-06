"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = __importDefault(require("../controllers/authController"));
const authMiddleware_1 = __importDefault(require("../middleware/authMiddleware"));
const router = (0, express_1.Router)();
// Route for user registration
router.post('/register', (req, res) => authController_1.default.register(req, res));
// Route for user login
router.post('/login', (req, res) => authController_1.default.login(req, res));
// Route for getting user profile, protected by authentication middleware
router.get('/profile', authMiddleware_1.default, (req, res) => {
    // authMiddleware attaches `user` to req when token is valid
    res.json({ user: req.user || null });
});
exports.default = router;
