import express from 'express';
import mongoose from 'mongoose';

const app = express();
const port = process.env.PORT || 8000;

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/octofit_db')
  .then(() => {
    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });
