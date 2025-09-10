const axios = require('axios');

const EMPLOYEE_SERVICE_URL = process.env.EMPLOYEE_SERVICE_URL;
const SERVICE_TOKEN = process.env.SERVICE_TOKEN;

async function fetchEmployee(employeeId) {
  if (!EMPLOYEE_SERVICE_URL) throw new Error('EMPLOYEE_SERVICE_URL not configured');

  const url = `${EMPLOYEE_SERVICE_URL}/employees/${employeeId}`;

  const res = await axios.get(url, {
    headers: {
      // include service token for internal auth
      'x-service-token': SERVICE_TOKEN,
      'Content-Type': 'application/json'
    },
    timeout: 5000
  });

  return res.data;
}

module.exports = { fetchEmployee };
