const express = require('express');
const path = require('path');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'christmas'
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/gifts', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, recipient, gift_name, price, wrapped, note, created_at FROM gifts ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error('DB error', err);
    res.status(500).json({ error: 'Error al leer la base de datos' });
  }
});

// health
app.get('/health', (req, res) => res.send('OK'));

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
