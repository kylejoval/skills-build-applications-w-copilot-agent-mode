import { Schema, model } from 'mongoose';

const leaderboardSchema = new Schema({
  userEmail: { type: String, required: true, unique: true },
  score: { type: Number, required: true },
  rank: Number,
  updatedAt: { type: Date, default: Date.now }
});

export const Leaderboard = model('Leaderboard', leaderboardSchema);
