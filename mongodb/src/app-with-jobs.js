const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
let db;
const mongoClient = new MongoClient(process.env.MONGODB_URI);

async function connectToDatabase() {
  try {
    await mongoClient.connect();
    db = mongoClient.db(process.env.MONGODB_DB_NAME);
    console.log('Connected to MongoDB successfully');
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1);
  }
}

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Employee Database API is running' });
});

// Employee routes
app.get('/api/employees', async (req, res) => {
  try {
    const employees = await db.collection('employees').find({}).limit(100).toArray();
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/employees/:empNo', async (req, res) => {
  try {
    const employee = await db.collection('employees').findOne({ emp_no: parseInt(req.params.empNo) });
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Department routes
app.get('/api/departments', async (req, res) => {
  try {
    const departments = await db.collection('departments').find({}).toArray();
    res.json(departments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Salary routes
app.get('/api/employees/:empNo/salaries', async (req, res) => {
  try {
    const salaries = await db.collection('salaries').find({ emp_no: parseInt(req.params.empNo) }).toArray();
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Title routes
app.get('/api/employees/:empNo/titles', async (req, res) => {
  try {
    const titles = await db.collection('titles').find({ emp_no: parseInt(req.params.empNo) }).toArray();
    res.json(titles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ IT JOBS API ENDPOINTS ============

// Job Categories
app.get('/api/it-jobs/categories', async (req, res) => {
  try {
    const categories = await db.collection('job_categories').find({}).sort({ growth_rate: -1 }).toArray();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Job Roles
app.get('/api/it-jobs/roles', async (req, res) => {
  try {
    const { category, experience_min, experience_max, salary_min, demand_level } = req.query;
    const filter = {};
    
    if (category) filter.category_id = category;
    if (experience_min) filter.experience_min = { $gte: parseInt(experience_min) };
    if (experience_max) filter.experience_max = { $lte: parseInt(experience_max) };
    if (salary_min) filter.salary_min = { $gte: parseInt(salary_min) };
    if (demand_level) filter.demand_level = demand_level;
    
    const roles = await db.collection('job_roles').find(filter).sort({ salary_max: -1 }).toArray();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/it-jobs/roles/:roleId', async (req, res) => {
  try {
    const role = await db.collection('job_roles').findOne({ role_id: req.params.roleId });
    if (!role) {
      return res.status(404).json({ error: 'Job role not found' });
    }
    res.json(role);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Skills
app.get('/api/it-jobs/skills', async (req, res) => {
  try {
    const { category, min_demand } = req.query;
    const filter = {};
    
    if (category) filter.category = category;
    if (min_demand) filter.demand_score = { $gte: parseInt(min_demand) };
    
    const skills = await db.collection('skills').find(filter).sort({ demand_score: -1 }).toArray();
    res.json(skills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/it-jobs/skills/trending', async (req, res) => {
  try {
    const trendingSkills = await db.collection('skills')
      .find({})
      .sort({ growth_rate: -1 })
      .limit(10)
      .toArray();
    res.json(trendingSkills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Market Trends
app.get('/api/it-jobs/trends', async (req, res) => {
  try {
    const trends = await db.collection('market_trends').find({}).sort({ impact_score: -1 }).toArray();
    res.json(trends);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Salary Trends
app.get('/api/it-jobs/salary-trends', async (req, res) => {
  try {
    const { role_id, min_salary } = req.query;
    const filter = {};
    
    if (role_id) filter.role_id = role_id;
    if (min_salary) filter.avg_salary = { $gte: parseInt(min_salary) };
    
    const salaryTrends = await db.collection('salary_trends')
      .find(filter)
      .sort({ avg_salary: -1 })
      .toArray();
    res.json(salaryTrends);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Companies
app.get('/api/it-jobs/companies', async (req, res) => {
  try {
    const companies = await db.collection('companies').find({}).sort({ avg_salary_premium: -1 }).toArray();
    res.json(companies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Analytics endpoints
app.get('/api/it-jobs/analytics/top-paying-roles', async (req, res) => {
  try {
    const topPayingRoles = await db.collection('job_roles')
      .find({})
      .sort({ salary_max: -1 })
      .limit(10)
      .project({ title: 1, salary_max: 1, demand_level: 1, remote_availability: 1 })
      .toArray();
    res.json(topPayingRoles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/it-jobs/analytics/skills-by-demand', async (req, res) => {
  try {
    const skillsByDemand = await db.collection('skills').aggregate([
      {
        $group: {
          _id: '$category',
          skills: { $push: { name: '$name', demand_score: '$demand_score', growth_rate: '$growth_rate' } },
          avg_demand: { $avg: '$demand_score' },
          avg_growth: { $avg: '$growth_rate' }
        }
      },
      { $sort: { avg_demand: -1 } }
    ]).toArray();
    res.json(skillsByDemand);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/it-jobs/analytics/remote-friendly-roles', async (req, res) => {
  try {
    const remoteFriendlyRoles = await db.collection('job_roles')
      .find({ remote_availability: { $gte: 80 } })
      .sort({ remote_availability: -1, salary_max: -1 })
      .project({ title: 1, remote_availability: 1, salary_max: 1, demand_level: 1 })
      .toArray();
    res.json(remoteFriendlyRoles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search endpoint
app.get('/api/it-jobs/search', async (req, res) => {
  try {
    const { q, type = 'roles' } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    
    let results = [];
    const searchRegex = new RegExp(q, 'i');
    
    if (type === 'roles' || type === 'all') {
      const roles = await db.collection('job_roles')
        .find({
          $or: [
            { title: searchRegex },
            { skills_required: { $in: [searchRegex] } },
            { skills_preferred: { $in: [searchRegex] } }
          ]
        })
        .toArray();
      results.push(...roles.map(role => ({ ...role, type: 'role' })));
    }
    
    if (type === 'skills' || type === 'all') {
      const skills = await db.collection('skills')
        .find({ name: searchRegex })
        .toArray();
      results.push(...skills.map(skill => ({ ...skill, type: 'skill' })));
    }
    
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
async function startServer() {
  await connectToDatabase();
  
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`IT Jobs API: http://localhost:${PORT}/api/it-jobs/roles`);
  });
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  await mongoClient.close();
  process.exit(0);
});

startServer().catch(console.error);

module.exports = app;