const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
	res.json({ status: 'ok' });
});

// Receive filter selections from FilterScreen
app.post('/api/filter', (req, res) => {
	const { category, days, budget, region } = req.body || {};
	console.log('[filter]', { category, days, budget, region, ts: new Date().toISOString() });
	// In a real app, persist or process here
	res.status(200).json({ ok: true });
});

// Receive entry/category selection from EntryCard
app.post('/api/entry', (req, res) => {
	const { category } = req.body || {};
	console.log('[entry]', { category, ts: new Date().toISOString() });
	res.status(200).json({ ok: true });
});

const PORT = process.env.PORT || 5174; // separate from Vite default 5173
app.listen(PORT, () => {
	console.log(`Backend listening on http://localhost:${PORT}`);
});
