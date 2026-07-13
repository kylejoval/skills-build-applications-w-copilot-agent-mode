"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.baseUrl = exports.app = void 0;
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const database_1 = require("./config/database");
const user_1 = require("./models/user");
const team_1 = require("./models/team");
const activity_1 = require("./models/activity");
const leaderboard_1 = require("./models/leaderboard");
const workout_1 = require("./models/workout");
const app = (0, express_1.default)();
exports.app = app;
app.use(express_1.default.json());
const port = Number(process.env.PORT || 8000);
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
exports.baseUrl = baseUrl;
const asyncHandler = (handler) => {
    return (req, res, next) => {
        void handler(req, res, next).catch(next);
    };
};
const createResourceRoute = (resource, Model) => {
    const router = express_1.default.Router();
    router.get('/', asyncHandler(async (_req, res) => {
        const items = await Model.find({}).lean();
        res.json({ resource, baseUrl, items });
    }));
    router.post('/', asyncHandler(async (req, res) => {
        const item = await Model.create(req.body);
        res.status(201).json({ resource, data: item });
    }));
    return router;
};
app.get('/api/health', asyncHandler(async (_req, res) => {
    const connected = mongoose_1.default.connection.readyState === 1;
    res.json({ status: 'ok', baseUrl, connected });
}));
app.use('/api/users', createResourceRoute('users', user_1.User));
app.use('/api/teams', createResourceRoute('teams', team_1.Team));
app.use('/api/activities', createResourceRoute('activities', activity_1.Activity));
app.use('/api/leaderboard', createResourceRoute('leaderboard', leaderboard_1.Leaderboard));
app.use('/api/workouts', createResourceRoute('workouts', workout_1.Workout));
if (process.env.NODE_ENV !== 'test') {
    app.listen(port, () => {
        console.log(`Server listening on port ${port}`);
    });
    (0, database_1.connectDatabase)()
        .then(() => {
        console.log('MongoDB connected');
    })
        .catch((error) => {
        console.error('MongoDB connection error:', error);
    });
}
