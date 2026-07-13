"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.baseUrl = exports.app = void 0;
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const app = (0, express_1.default)();
exports.app = app;
app.use(express_1.default.json());
const port = Number(process.env.PORT || 8000);
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
exports.baseUrl = baseUrl;
const createResourceRoute = (resource) => {
    const router = express_1.default.Router();
    router.get('/', (_req, res) => {
        res.json({ resource, baseUrl, items: [] });
    });
    router.post('/', (req, res) => {
        res.status(201).json({ resource, data: req.body });
    });
    return router;
};
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', baseUrl });
});
app.use('/api/users', createResourceRoute('users'));
app.use('/api/teams', createResourceRoute('teams'));
app.use('/api/activities', createResourceRoute('activities'));
app.use('/api/leaderboard', createResourceRoute('leaderboard'));
app.use('/api/workouts', createResourceRoute('workouts'));
if (process.env.NODE_ENV !== 'test') {
    app.listen(port, () => {
        console.log(`Server listening on port ${port}`);
    });
    mongoose_1.default.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/octofit_db')
        .then(() => {
        console.log('MongoDB connected');
    })
        .catch((error) => {
        console.error('MongoDB connection error:', error);
    });
}
