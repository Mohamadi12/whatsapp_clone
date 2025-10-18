import express from 'express';
import cors from 'cors';
import path from 'path';

import conversationRoutes from './routes/conversationRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import { ENV } from './config/env.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/conversations', conversationRoutes);
app.use('/api/messages', messageRoutes);


app.get('/chat', (_, res:any) => {
  res.status(200).json({ status: 'OK', message: 'Serveur de chat opérationnel' });
});

app.listen(ENV.PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${ENV.PORT}`);
});