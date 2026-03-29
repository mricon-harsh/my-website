require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors({ origin: true })); // allow all origins for local development
const PORT = process.env.PORT || 3000;
const AT_USERNAME = process.env.AT_USERNAME;
const AT_API_KEY = process.env.AT_API_KEY;
const AT_SENDER_ID = process.env.AT_SENDER_ID || 'ICONSchool';
const SMS_LOG_FILE = path.join(__dirname, 'sms_logs.json');

if (!AT_USERNAME || !AT_API_KEY) {
  console.warn('Warning: AT_USERNAME or AT_API_KEY is missing in .env. SMS will not be sent.');
}

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

function getAllLogs() {
  try {
    return JSON.parse(fs.readFileSync(SMS_LOG_FILE, 'utf8')) || [];
  } catch (error) {
    return [];
  }
}

function appendLog(entry) {
  const logs = getAllLogs();
  logs.unshift(entry);
  fs.writeFileSync(SMS_LOG_FILE, JSON.stringify(logs.slice(0, 1000), null, 2), 'utf8');
}

app.post('/send-sms', async (req, res) => {
  const { to, message, meta } = req.body;

  if (!Array.isArray(to) || to.length === 0) {
    return res.status(400).json({ success: false, error: 'No recipients provided' });
  }
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ success: false, error: 'No message provided' });
  }

  const target = to.filter(Boolean).join(',');

  if (!AT_USERNAME || !AT_API_KEY) {
    const errorPayload = { success: false, error: 'SMS provider credentials not configured' };
    appendLog({ timestamp: new Date().toISOString(), to, message, meta, status: 'failed', error: errorPayload.error });
    return res.status(500).json(errorPayload);
  }

  try {
    const AfricasTalking = require('africastalking')({ username: AT_USERNAME, apiKey: AT_API_KEY });
    const sms = AfricasTalking.SMS;

    const response = await sms.send({
      to: target,
      message,
      from: AT_SENDER_ID
    });

    appendLog({ timestamp: new Date().toISOString(), to, message, meta, status: 'success', response });
    res.json({ success: true, data: response });
  } catch (error) {
    appendLog({ timestamp: new Date().toISOString(), to, message, meta, status: 'failed', error: error.message });
    res.status(500).json({ success: false, error: error.message || 'SMS provider error' });
  }
});

app.get('/sms-logs', (req, res) => {
  res.json({ success: true, logs: getAllLogs() });
});

app.listen(PORT, () => {
  console.log(`>> School SMS backend running on http://localhost:${PORT}`);
});
