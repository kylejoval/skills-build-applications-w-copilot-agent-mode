"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const user_1 = require("../models/user");
const team_1 = require("../models/team");
const activity_1 = require("../models/activity");
const leaderboard_1 = require("../models/leaderboard");
const workout_1 = require("../models/workout");
// Seed the octofit_db database with test data
async function seedDatabase() {
    const connectionString = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            user_1.User.deleteMany({}),
            team_1.Team.deleteMany({}),
            activity_1.Activity.deleteMany({}),
            leaderboard_1.Leaderboard.deleteMany({}),
            workout_1.Workout.deleteMany({})
        ]);
        const users = await user_1.User.insertMany([
            {
                name: 'Ava Chen',
                email: 'ava@example.com',
                age: 29,
                fitnessGoal: 'Marathon training',
                city: 'Seattle'
            },
            {
                name: 'Marcus Lee',
                email: 'marcus@example.com',
                age: 34,
                fitnessGoal: 'Strength endurance',
                city: 'Austin'
            }
        ]);
        await team_1.Team.insertMany([
            {
                name: 'Peak Performers',
                captain: users[0].email,
                members: [users[0].email, users[1].email],
                goal: 'Complete 100 miles this month'
            }
        ]);
        await activity_1.Activity.insertMany([
            {
                userEmail: users[0].email,
                type: 'run',
                durationMinutes: 42,
                distanceKm: 8.4,
                calories: 540,
                date: new Date('2026-07-10')
            },
            {
                userEmail: users[1].email,
                type: 'strength',
                durationMinutes: 55,
                distanceKm: 0,
                calories: 380,
                date: new Date('2026-07-11')
            }
        ]);
        await leaderboard_1.Leaderboard.insertMany([
            {
                userEmail: users[0].email,
                score: 920,
                rank: 1
            },
            {
                userEmail: users[1].email,
                score: 840,
                rank: 2
            }
        ]);
        await workout_1.Workout.insertMany([
            {
                title: 'Morning HIIT',
                focus: 'cardio',
                difficulty: 'intermediate',
                durationMinutes: 25,
                instructions: ['Warm up for 5 minutes', 'Alternate 30s fast and 60s easy']
            },
            {
                title: 'Core Builder',
                focus: 'core',
                difficulty: 'beginner',
                durationMinutes: 20,
                instructions: ['Perform 3 rounds', 'Rest 30 seconds between rounds']
            }
        ]);
        console.log('Seed data inserted successfully');
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
