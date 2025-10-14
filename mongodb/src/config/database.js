const { MongoClient } = require('mongodb');
require('dotenv').config();

class DatabaseConfig {
  constructor() {
    this.client = null;
    this.db = null;
    this.uri = process.env.MONGODB_URI;
    this.dbName = process.env.MONGODB_DB_NAME;
  }

  async connect() {
    try {
      this.client = new MongoClient(this.uri);
      await this.client.connect();
      this.db = this.client.db(this.dbName);
      
      // Test connection
      await this.db.admin().ping();
      console.log('Connected to MongoDB database:', this.dbName);
      
      return this.db;
    } catch (error) {
      console.error('MongoDB connection error:', error);
      throw error;
    }
  }

  async disconnect() {
    if (this.client) {
      await this.client.close();
      console.log('Disconnected from MongoDB');
    }
  }

  getDatabase() {
    if (!this.db) {
      throw new Error('Database not connected. Call connect() first.');
    }
    return this.db;
  }

  async createIndexes() {
    try {
      const db = this.getDatabase();
      
      // Create indexes for better performance
      await db.collection('employees').createIndexes([
        { key: { emp_no: 1 }, unique: true },
        { key: { first_name: 1, last_name: 1 } },
        { key: { hire_date: 1 } }
      ]);

      await db.collection('departments').createIndexes([
        { key: { dept_no: 1 }, unique: true },
        { key: { dept_name: 1 }, unique: true }
      ]);

      await db.collection('salaries').createIndexes([
        { key: { emp_no: 1, from_date: 1 } },
        { key: { salary: 1 } }
      ]);

      await db.collection('titles').createIndexes([
        { key: { emp_no: 1, from_date: 1 } },
        { key: { title: 1 } }
      ]);

      await db.collection('dept_emp').createIndexes([
        { key: { emp_no: 1, dept_no: 1 } }
      ]);

      await db.collection('dept_manager').createIndexes([
        { key: { emp_no: 1, dept_no: 1 } }
      ]);

      console.log('Database indexes created successfully');
    } catch (error) {
      console.error('Error creating indexes:', error);
      throw error;
    }
  }
}

module.exports = DatabaseConfig;