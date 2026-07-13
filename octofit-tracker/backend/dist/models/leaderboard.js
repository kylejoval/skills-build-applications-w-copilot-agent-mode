"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Leaderboard = void 0;
const mongoose_1 = require("mongoose");
const leaderboardSchema = new mongoose_1.Schema({
    userEmail: { type: String, required: true, unique: true },
    score: { type: Number, required: true },
    rank: Number,
    updatedAt: { type: Date, default: Date.now }
});
exports.Leaderboard = (0, mongoose_1.model)('Leaderboard', leaderboardSchema);
