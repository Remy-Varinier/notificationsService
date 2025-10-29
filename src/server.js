require('dotenv').config();
const express = require('express');
const axios = require('axios');
const userkeys = require('./userkeys');

const app = express();
app.use(express.json());

app.post('/notify', async (req, res) => {
  const { names, message, title } = req.body;
  if (!Array.isArray(names) || typeof message !== 'string') {
    return res.status(400).json({ error: 'Entrée invalide' });
  }

  const results = [];
  for (const name of names) {
    const accessToken = userkeys[name];
    if (!accessToken) {
      results.push({ name, status: 'error', error: 'access_token introuvable' });
      continue;
    }
    try {
      await axios.post('https://api.pushbullet.com/v2/pushes', {
        type: 'note',
        title: title || 'Notification',
        body: message
      }, {
        headers: {
          'Access-Token': accessToken,
          'Content-Type': 'application/json'
        }
      });
      results.push({ name, status: 'sent' });
    } catch (err) {
      if (err.response) {
        console.error('Erreur Pushbullet:', err.response.data);
        results.push({ name, status: 'error', error: err.response.data });
      } else {
        console.error('Erreur Axios:', err.message);
        results.push({ name, status: 'error', error: err.message });
      }
    }
  }
  res.json({ results });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
