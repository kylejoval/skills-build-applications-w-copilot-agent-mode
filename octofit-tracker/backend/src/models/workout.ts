import { Schema, model } from 'mongoose';

const workoutSchema = new Schema({
  title: { type: String, required: true },
  focus: String,
  difficulty: String,
  durationMinutes: Number,
  instructions: [String],
  createdAt: { type: Date, default: Date.now }
});

export const Workout = model('Workout', workoutSchema);
