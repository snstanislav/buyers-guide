import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractAll, sortItems } from './models/data-manager.js';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/*
app.get('/', async (req, res) => {
  res.send(await extractAll());
});

app.get('/about', (req, res) => {
  res.send('About page');
});
*/

app.use(express.static(path.join(__dirname, '../frontend/build')));

app.get('/api/data', async (req, res) => {
  try {
    const data = await extractAll();
    res.json(data);
  } catch (err) {
    console.error('Error in /api/data:', err);
    res.status(500).json({ error: "Failed to fetch data..." });
  }
});

app.use(express.json());

app.post('/api/query', async (req, res) => {
  if (req.body) {
    const { propName, order } = req.body;
    const result = await sortItems(propName, order);
    res.json(result);
  }
});

app.get("/*splat", (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});