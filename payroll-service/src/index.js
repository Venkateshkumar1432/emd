require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const payrollRoutes = require('./routes/payroll.routes');

const app = express();
app.use(bodyParser.json());

// mount routes
app.use('/payroll', payrollRoutes);

// health
app.get('/', (req, res) => res.json({ status: 'payroll-service OK' }));

const PORT = process.env.PORT || 4005;
app.listen(PORT, () => {
  console.log(`Payroll Service running on ${PORT}`);
});
