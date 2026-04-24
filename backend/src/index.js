import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import prisma from './lib/prisma.js';

dotenv.config({ path: '../.env' }); // Load from root if moved there, but here it's in the same folder

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Example API: Get all query logs
app.get('/api/queries', async (req, res) => {
  try {
    const queries = await prisma.queryLog.findMany({
      include: { user: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(queries);
  } catch (error) {
    console.error('Error fetching queries:', error);
    res.status(500).json({ error: 'Failed to fetch queries' });
  }
});

// Example API: Submit a new query for optimization
app.post('/api/optimize', async (req, res) => {
  const { query, userId } = req.body;
  
  if (!query || !userId) {
    return res.status(400).json({ error: 'Query and userId are required' });
  }

  try {
    // Here you would integrate with your AI logic
    // For now, we'll just log it
    const log = await prisma.queryLog.create({
      data: {
        query,
        userId,
        status: 'optimizing'
      }
    });

    res.status(201).json({ 
      message: 'Query submitted for optimization', 
      id: log.id 
    });
  } catch (error) {
    console.error('Error submitting query:', error);
    res.status(500).json({ error: 'Failed to submit query' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
