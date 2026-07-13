import { Schema, model } from 'mongoose';

const activitySchema = new Schema({
  userEmail: { type: String, required: true },
  type: { type: String, required: true },
  durationMinutes: Number,
  distanceKm: Number,
  calories: Number,
  date: { type: Date, default: Date.now }
});

export const Activity = model('Activity', activitySchema);
