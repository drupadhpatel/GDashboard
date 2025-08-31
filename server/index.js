import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// In-memory store to keep this demo simple
let profiles = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '9123456789',
    socials: { instagram: '', youtube: '' },
    createdAt: Date.now(),
  },
];

// Mock stats for dashboard widgets and charts
const stats = {
  totalRevenue: 2129430,
  totalTransactions: 1520,
  totalLikes: 9721,
  totalUsers: 9721,
  activities: [
    { week: 'Week 1', user: 500, guest: 300 },
    { week: 'Week 2', user: 350, guest: 200 },
    { week: 'Week 3', user: 200, guest: 150 },
    { week: 'Week 4', user: 400, guest: 250 },
  ],
  topProducts: [
    { name: 'Basic Tees', value: 55, color: '#72D66B' },
    { name: 'Custom Short Pants', value: 31, color: '#F5C453' },
    { name: 'Super Hoodies', value: 14, color: '#F16C6C' },
  ],
};

// Health
app.get('/api/health', (_req, res) => res.json({ ok: true }));

// Stats endpoints
app.get('/api/stats', (_req, res) => res.json(stats));

// Profiles CRUD
app.get('/api/profiles', (_req, res) => res.json(profiles));

app.post('/api/profiles', (req, res) => {
  const { name, email, phone, socials } = req.body || {};
  const newProfile = {
    id: String(Date.now()),
    name,
    email,
    phone,
    socials: socials || { instagram: '', youtube: '' },
    createdAt: Date.now(),
  };
  profiles.push(newProfile);
  res.status(201).json(newProfile);
});

app.put('/api/profiles/:id', (req, res) => {
  const { id } = req.params;
  const idx = profiles.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });
  profiles[idx] = { ...profiles[idx], ...req.body };
  res.json(profiles[idx]);
});

app.delete('/api/profiles/:id', (req, res) => {
  const { id } = req.params;
  const before = profiles.length;
  profiles = profiles.filter(p => p.id !== id);
  if (profiles.length === before) return res.status(404).json({ message: 'Not found' });
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});



