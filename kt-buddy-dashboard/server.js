const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// JSON database file paths
const TEAM_MEMBERS_FILE = path.join(__dirname, 'data', 'teamMembers.json');
const DASHBOARD_STATS_FILE = path.join(__dirname, 'data', 'dashboardStats.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Helper function to read JSON file
const readJSONFile = (filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    }
    return null;
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return null;
  }
};

// Helper function to write JSON file
const writeJSONFile = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
    return false;
  }
};

// Initialize team members data if file doesn't exist
const initializeTeamMembersData = () => {
  const teamMembers = [
    {
      id: "1",
      employeeId: "EMP001",
      firstName: "Abhishek",
      lastName: "Chaudhari",
      email: "abhishek.chaudhari@company.com",
      department: "Engineering",
      role: "Data Engineer",
      level: "Senior",
      isManager: false,
      managerId: "2",
      technologies: ["Python", "SQL", "Apache Spark", "Kafka", "AWS", "Docker", "Airflow"],
      experience: "5 years",
      specialization: "Big Data Processing & ETL Pipelines",
      certifications: ["AWS Certified Data Engineer", "Databricks Certified"],
      bio: "Experienced Data Engineer specializing in building scalable data pipelines and analytics solutions."
    },
    {
      id: "2",
      employeeId: "EMP002",
      firstName: "Rupesh",
      lastName: "Shah",
      email: "rupesh.shah@company.com",
      department: "Engineering",
      role: "Manager",
      level: "Senior Manager",
      isManager: true,
      managerId: null,
      technologies: ["Team Leadership", "Project Management", "Agile", "DevOps", "Architecture"],
      experience: "8 years",
      specialization: "Engineering Management & Technical Strategy",
      certifications: ["PMP", "Scrum Master", "AWS Solutions Architect"],
      bio: "Engineering Manager with expertise in leading cross-functional teams and delivering complex technical projects."
    },
    {
      id: "3",
      employeeId: "EMP003",
      firstName: "Pramod",
      lastName: "Yadav",
      email: "pramod.yadav@company.com",
      department: "Engineering",
      role: "Frontend Engineer",
      level: "Mid-level",
      isManager: false,
      managerId: "2",
      technologies: ["React", "TypeScript", "JavaScript", "CSS", "HTML", "Redux", "Next.js"],
      experience: "4 years",
      specialization: "Modern Frontend Development & User Experience",
      certifications: ["React Developer Certification", "Google UX Design"],
      bio: "Frontend Engineer passionate about creating intuitive user interfaces and modern web applications."
    },
    {
      id: "4",
      employeeId: "EMP004",
      firstName: "Lahu",
      lastName: "Mane",
      email: "lahu.mane@company.com",
      department: "Engineering",
      role: "Full Stack Engineer",
      level: "Senior",
      isManager: false,
      managerId: "2",
      technologies: ["Node.js", "React", "MongoDB", "Express", "AWS", "Docker", "Kubernetes"],
      experience: "6 years",
      specialization: "Full Stack Development & Cloud Architecture",
      certifications: ["AWS Developer Associate", "MongoDB Professional"],
      bio: "Full Stack Engineer with expertise in building end-to-end web applications and cloud solutions."
    },
    {
      id: "5",
      employeeId: "EMP005",
      firstName: "Swapnil",
      lastName: "Salunkhe",
      email: "swapnil.salunkhe@company.com",
      department: "Engineering",
      role: "Software Engineer",
      level: "Mid-level",
      isManager: false,
      managerId: "2",
      technologies: ["Java", "Spring Boot", "MySQL", "Git", "Jenkins", "REST APIs"],
      experience: "3 years",
      specialization: "Backend Development & API Design",
      certifications: ["Oracle Java SE Certification"],
      bio: "Software Engineer focused on backend development and building robust, scalable APIs."
    }
  ];

  if (!fs.existsSync(TEAM_MEMBERS_FILE)) {
    writeJSONFile(TEAM_MEMBERS_FILE, teamMembers);
    console.log('Team members data initialized');
  }
};

// Initialize dashboard stats data
const initializeDashboardStats = () => {
  const stats = {
    totalEmployees: 5,
    activeProjects: 3,
    completedKTs: 12,
    avgKTTime: "2.5 weeks",
    teamOverview: {
      totalMembers: 5,
      managersCount: 1,
      engineersCount: 4,
      activeKTs: 3
    }
  };

  if (!fs.existsSync(DASHBOARD_STATS_FILE)) {
    writeJSONFile(DASHBOARD_STATS_FILE, stats);
    console.log('Dashboard stats data initialized');
  }
};

// API Routes

// Get all team members
app.get('/api/team-members', (req, res) => {
  const teamMembers = readJSONFile(TEAM_MEMBERS_FILE);
  if (teamMembers) {
    res.json(teamMembers);
  } else {
    res.status(500).json({ error: 'Failed to load team members data' });
  }
});

// Get specific team member by ID
app.get('/api/team-members/:id', (req, res) => {
  const teamMembers = readJSONFile(TEAM_MEMBERS_FILE);
  if (teamMembers) {
    const member = teamMembers.find(m => m.id === req.params.id);
    if (member) {
      res.json(member);
    } else {
      res.status(404).json({ error: 'Team member not found' });
    }
  } else {
    res.status(500).json({ error: 'Failed to load team members data' });
  }
});

// Get dashboard stats
app.get('/api/dashboard-stats', (req, res) => {
  const stats = readJSONFile(DASHBOARD_STATS_FILE);
  if (stats) {
    res.json(stats);
  } else {
    res.status(500).json({ error: 'Failed to load dashboard stats' });
  }
});

// Update team member
app.put('/api/team-members/:id', (req, res) => {
  const teamMembers = readJSONFile(TEAM_MEMBERS_FILE);
  if (teamMembers) {
    const memberIndex = teamMembers.findIndex(m => m.id === req.params.id);
    if (memberIndex !== -1) {
      teamMembers[memberIndex] = { ...teamMembers[memberIndex], ...req.body };
      if (writeJSONFile(TEAM_MEMBERS_FILE, teamMembers)) {
        res.json(teamMembers[memberIndex]);
      } else {
        res.status(500).json({ error: 'Failed to update team member' });
      }
    } else {
      res.status(404).json({ error: 'Team member not found' });
    }
  } else {
    res.status(500).json({ error: 'Failed to load team members data' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Initialize data
initializeTeamMembersData();
initializeDashboardStats();

// Start server
app.listen(PORT, () => {
  console.log(`KT Buddy Backend Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Team Members API: http://localhost:${PORT}/api/team-members`);
});

module.exports = app;