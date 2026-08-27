import express from 'express';
import cors from 'cors';
import projectsRouter from './routes/projects';
import errorHandler from './middleware/errorHandler';
import logger from './middleware/logger';
import rateLimiter from './middleware/rateLimiter';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(logger);
app.use(rateLimiter);

app.use('/api/projects', projectsRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
