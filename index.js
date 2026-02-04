const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();   // 👈 BẮT BUỘC

const app = express();
app.use(cors());
app.use(express.json());

// Route test server
app.get('/', (req, res) => {
  res.send('AI Backend Running OK');
});

// Route chat AI
app.post('/api/chat', async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await axios.post(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
      {
        contents: [
          {
            parts: [{ text: userMessage }]
          }
        ]
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        params: {
          key: process.env.GEMINI_API_KEY
        }
      }
    );

    const reply =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response';

    res.json({ reply });

  } catch (error) {
    console.error('AI Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'AI server error' });
  }
});

// START SERVER 👇
app.listen(3000, () => {
  console.log("AI Backend Running OK");
});
