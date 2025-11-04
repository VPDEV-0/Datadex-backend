// d-dex-backend/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const ImageKit = require('imagekit');

const app = express();
const port = process.env.PORT || 3001;

// Allow requests from your live and local sites
app.use(cors({
  origin: [
    "http://localhost:5173", 
    "https://d-dex-af342.web.app", 
    "https://datadex.live"
  ]
}));

// Init ImageKit
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

// Create the authentication endpoint
app.get('/api/imagekit-auth', (req, res) => {
  try {
    const token = imagekit.getAuthenticationParameters();
    res.json(token); // Send token, signature, and expire time
  } catch (error) {
    console.error("Error generating ImageKit token:", error);
    res.status(500).json({ error: "Failed to generate token" });
  }
});

app.listen(port, () => {
  console.log(`ImageKit auth server listening on port ${port}`);
});