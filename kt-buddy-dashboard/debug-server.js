const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

console.log('Starting KT Buddy Backend Server...');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

console.log('Middleware configured');

// Test data folder
const dataDir = path.join(__dirname, 'data');
console.log('Data directory:', dataDir);

if (!fs.existsSync(dataDir)) {
  console.log('Creating data directory...');
  fs.mkdirSync(dataDir, { recursive: true });
}

// JSON database file paths
const TEAM_MEMBERS_FILE = path.join(dataDir, 'teamMembers.json');
console.log('Team members file:', TEAM_MEMBERS_FILE);

// Check if files exist
console.log('Team members file exists:', fs.existsSync(TEAM_MEMBERS_FILE));

// Helper function to read JSON file
const readJSONFile = (filePath) => {
  try {
    console.log(`Reading file: ${filePath}`);
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(data);
      console.log(`Successfully read ${parsed.length} records from ${filePath}`);
      return parsed;
    }
    console.log(`File does not exist: ${filePath}`);
    return [];
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
};

// Routes
app.get('/health', (req, res) => {
  console.log('Health check requested');
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'KT Buddy Backend is running'
  });
});

app.get('/api/team-members', (req, res) => {
  console.log('Team members requested');
  try {
    const teamMembers = readJSONFile(TEAM_MEMBERS_FILE);
    console.log(`Returning ${teamMembers.length} team members`);
    res.json(teamMembers);
  } catch (error) {
    console.error('Error in /api/team-members:', error);
    res.status(500).json({ error: 'Failed to load team members data' });
  }
});

app.get('/api/team-members/:id', (req, res) => {
  console.log(`Team member ${req.params.id} requested`);
  try {
    const teamMembers = readJSONFile(TEAM_MEMBERS_FILE);
    const member = teamMembers.find(m => m.id === req.params.id);
    if (member) {
      console.log(`Found team member: ${member.firstName} ${member.lastName}`);
      res.json(member);
    } else {
      console.log(`Team member ${req.params.id} not found`);
      res.status(404).json({ error: 'Team member not found' });
    }
  } catch (error) {
    console.error('Error in /api/team-members/:id:', error);
    res.status(500).json({ error: 'Failed to load team member data' });
  }
});

console.log('Routes configured');

// Start server
const server = app.listen(PORT, (err) => {
  if (err) {
    console.error('Server failed to start:', err);
    process.exit(1);
  }
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📋 Health: http://localhost:${PORT}/health`);
  console.log(`👥 Team: http://localhost:${PORT}/api/team-members`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use`);
  }
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('Server shutting down...');
  server.close();
  process.exit(0);
});

console.log('Server setup complete');

module.exports = app;