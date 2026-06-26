const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Node.js Docker App</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background: #f0f4f8;
          }
          .container {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }
          h1 { color: #2c3e50; }
          .info { background: #e8f4f8; padding: 15px; border-radius: 5px; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🚀 Node.js Docker App</h1>
          <div class="info">
            <p><strong>Status:</strong> Running successfully!</p>
            <p><strong>Hostname:</strong> ${os.hostname()}</p>
            <p><strong>Node Version:</strong> ${process.version}</p>
            <p><strong>Server Time:</strong> ${new Date().toLocaleString()}</p>
          </div>
          <h2>API Endpoints</h2>
          <ul>
            <li><code>GET /</code> - This page</li>
            <li><code>GET /api/health</code> - Health check</li>
            <li><code>GET /api/info</code> - System information</li>
          </ul>
        </div>
      </body>
    </html>
  `);
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.get('/api/info', (req, res) => {
  res.json({
    hostname: os.hostname(),
    platform: os.platform(),
    nodeVersion: process.version,
    memory: {
      total: os.totalmem(),
      free: os.freemem(),
      used: os.totalmem() - os.freemem()
    },
    environment: process.env.NODE_ENV || 'development'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`ℹ️  System info: http://localhost:${PORT}/api/info`);
});