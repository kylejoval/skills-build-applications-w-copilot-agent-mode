import express, { type RequestHandler, type Request, type Response, type NextFunction } from 'express';
import mongoose from 'mongoose';
import { connectDatabase } from './config/database';
import { User } from './models/user';
import { Team } from './models/team';
import { Activity } from './models/activity';
import { Leaderboard } from './models/leaderboard';
import { Workout } from './models/workout';

const app = express();
app.use(express.json());

const port = Number(process.env.PORT || 8000);
const getBaseUrl = () => {
  const codespaceName = process.env.CODESPACE_NAME;
  return codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
};
const baseUrl = getBaseUrl();

type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<void>;

const asyncHandler = (handler: AsyncHandler): RequestHandler => {
  return (req, res, next) => {
    void handler(req, res, next).catch(next);
  };
};

const createResourceRoute = (resource: string, Model: mongoose.Model<any>) => {
  const router = express.Router();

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
  const connected = mongoose.connection.readyState === 1;
  res.json({ status: 'ok', baseUrl, connected });
}));

app.use('/api/users', createResourceRoute('users', User));
app.use('/api/teams', createResourceRoute('teams', Team));
app.use('/api/activities', createResourceRoute('activities', Activity));
app.use('/api/leaderboard', createResourceRoute('leaderboard', Leaderboard));
app.use('/api/workouts', createResourceRoute('workouts', Workout));

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });

  connectDatabase()
    .then(() => {
      console.log('MongoDB connected');
    })
    .catch((error) => {
      console.error('MongoDB connection error:', error);
    });
}

export { app, baseUrl };
