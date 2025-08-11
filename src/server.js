import('dotenv').then(() => {}); // allow top-level await-like .env load with ESM if needed
import app from './app.js';

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));