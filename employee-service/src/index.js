require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const employeeRoutes = require('./routes/employees');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(bodyParser.json());
console.log("Starting employee-service...");
app.use('/employees', employeeRoutes);

// health
app.get('/', (req, res) => res.json({ status: 'employee-service OK' }));

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => {
  console.log(`Employee service listening on port ${PORT}`);
});
