require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');          // ← add this
const twilio = require('twilio');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));   // ← add this: serves index.html, style.css, script.js from the project root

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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));