const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json());

// JSON database file paths
const TEAM_MEMBERS_FILE = path.join(__dirname, 'data', 'teamMembers.json');
const DASHBOARD_STATS_FILE = path.join(__dirname, 'data', 'dashboardStats.json');

// Helper function to read JSON file
const readJSONFile = (filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
};

// API Routes

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'KT Buddy Backend is running'
  });
});

// Get all team members
app.get('/api/team-members', (req, res) => {
  try {
    const teamMembers = readJSONFile(TEAM_MEMBERS_FILE);
    res.json(teamMembers);
  } catch (error) {
    console.error('Error in /api/team-members:', error);
    res.status(500).json({ error: 'Failed to load team members data' });
  }
});

// Get specific team member by ID
app.get('/api/team-members/:id', (req, res) => {
  try {
    const teamMembers = readJSONFile(TEAM_MEMBERS_FILE);
    const member = teamMembers.find(m => m.id === req.params.id);
    if (member) {
      res.json(member);
    } else {
      res.status(404).json({ error: 'Team member not found' });
    }
  } catch (error) {
    console.error('Error in /api/team-members/:id:', error);
    res.status(500).json({ error: 'Failed to load team member data' });
  }
});

// Get dashboard stats
app.get('/api/dashboard-stats', (req, res) => {
  try {
    const stats = readJSONFile(DASHBOARD_STATS_FILE);
    res.json(stats);
  } catch (error) {
    console.error('Error in /api/dashboard-stats:', error);
    res.status(500).json({ error: 'Failed to load dashboard stats' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, '127.0.0.1', () => {
  console.log(`🚀 KT Buddy Backend Server running on http://127.0.0.1:${PORT}`);
  console.log(`📋 Health check: http://127.0.0.1:${PORT}/health`);
  console.log(`👥 Team Members API: http://127.0.0.1:${PORT}/api/team-members`);
}).on('error', (err) => {
  console.error('Server failed to start:', err);
});

module.exports = app;