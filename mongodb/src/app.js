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

// Start server
async function startServer() {
  await connectToDatabase();
  
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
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