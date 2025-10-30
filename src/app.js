import express from 'express';
import pecaRoutes from './routes/pecaRoutes.js';

const app = express();
app.use(express.json());

app.use('/pecas', pecaRoutes);

export default app;
