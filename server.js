require('dotenv').config();
console.log('DEBUG:', process.env.MY_PHONE_NUMBER, process.env.TWILIO_SID);
const express = require('express');
const cors = require('cors');
const twilio = require('twilio');

const app = express();
app.use(cors());
app.use(express.json());

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

app.post('/submit-form', async (req, res) => {
  const { name, place, purpose, date, time } = req.body;

  const messageBody =
    `New appointment request!\n` +
    `From: ${name}\n` +
    `Place: ${place}\n` +
    `Purpose: ${purpose}\n` +
    `Date: ${date}\n` +
    `Time: ${time}`;

  try {
    await client.messages.create({
      body: messageBody,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: process.env.MY_PHONE_NUMBER
    });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));