const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS so your command center frontend can access this backend securely
app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Enable JSON parsing for incoming request bodies
app.use(express.json());

// Preset 1: Root status route
app.get('/', (req, res) => {
  res.json({
    status: "online",
    node: "void-haus-core-01",
    message: "Handshake verified. Welcome to the Void core.",
    timestamp: new Date().toISOString()
  });
});

// Preset 2: Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    uptime: process.uptime(),
    status: "healthy",
    memoryUsage: process.memoryUsage()
  });
});

// Preset 3: API version endpoint
app.get('/api/v1', (req, res) => {
  res.json({
    version: "v1.0.0",
    codename: "Cosmic Fog",
    availableEndpoints: ["/health", "/api/v1", "/api/users"]
  });
});

// Preset 4: POST simulation for user creation
app.post('/api/users', (req, res) => {
  const { name, role } = req.body || {};
  
  if (!name) {
    return res.status(400).json({ error: "Missing parameter 'name' in request body." });
  }

  res.status(201).json({
    message: "User provisioned successfully inside Void Node environment.",
    user: {
      id: Math.floor(Math.random() * 9000) + 1000,
      name,
      role: role || "explorer",
      created_at: new Date().toISOString()
    }
  });
});

// Start listening for traffic
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Void node active on interface port ${PORT}`);
});
