const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In‑memory data for demonstration
let jobs = [
  { id: 1, title: 'Record 10s audio', type: 'audio', reward: 5, status: 'available' },
  { id: 2, title: 'Transcribe a sentence', type: 'text', reward: 3, status: 'available' }
];

let skills = [
  { id: 1, name: 'Language', unlocked: true },
  { id: 2, name: 'Audio', unlocked: false }
];

let wallet = { balance: 0, history: [] };

// Routes
app.get('/api/jobs', (req, res) => {
  res.json(jobs);
});

app.post('/api/jobs/:id/accept', (req, res) => {
  const jobId = parseInt(req.params.id);
  const job = jobs.find(j => j.id === jobId);
  if (!job || job.status !== 'available') {
    return res.status(400).json({ message: 'Job unavailable' });
  }
  job.status = 'active';
  // Simulate job completion: update wallet and history
  wallet.balance += job.reward;
  wallet.history.push({
    amount: job.reward,
    date: new Date().toISOString(),
    description: job.title
  });
  // Unlock the next locked skill
  const nextSkill = skills.find(s => !s.unlocked);
  if (nextSkill) nextSkill.unlocked = true;
  res.json({ message: 'Job accepted' });
});

app.get('/api/skills', (req, res) => {
  res.json(skills);
});

app.get('/api/wallet', (req, res) => {
  res.json(wallet);
});

app.post('/api/wallet/withdraw', (req, res) => {
  if (wallet.balance <= 0) {
    return res.status(400).json({ message: 'No balance to withdraw' });
  }
  wallet.history.push({
    amount: -wallet.balance,
    date: new Date().toISOString(),
    description: 'Withdraw to UPI'
  });
  wallet.balance = 0;
  res.json({ message: 'Withdrawal successful' });
});

// Basic login route for demonstration
app.post('/api/login', (req, res) => {
  // Accept any code and return a demo token
  res.json({ token: 'demo-token' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});