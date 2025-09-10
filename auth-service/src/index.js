require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const cors = require('cors');
const app = express();
app.use(bodyParser.json());
app.use(cors());
// routes
app.use('/auth', authRoutes);

// health
app.get('/', (req, res) => res.json({ status: 'auth-service OK' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Auth service listening on port ${PORT}`);
});
