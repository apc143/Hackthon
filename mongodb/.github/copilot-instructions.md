# MongoDB Employee Database Project

This project creates an employee database using MongoDB, converted from SQL structure.

## Project Context
- **Database**: MongoDB with employee collections
- **Runtime**: Node.js with MongoDB driver
- **Purpose**: Employee management system with departments, positions, and salaries
- **Data Source**: Converted from SQL employee database

## Key Components
- Employee collection with personal information and employment details
- Department collection with department information
- Position/role management within departments
- Salary tracking and history
- Database import/export scripts

## Development Guidelines
- Use MongoDB best practices for schema design
- Implement proper indexing for performance
- Follow Node.js async/await patterns
- Include data validation and error handling
- Provide clear documentation for database operations

## Collections Structure
- `employees`: Main employee records
- `departments`: Department information
- `positions`: Job positions and roles
- `salaries`: Salary history and current compensation

## Required Skills
- MongoDB query operations (find, aggregate, update)
- Node.js and npm package management
- Database schema design and optimization
- Data import/migration techniques

## Quick Start
1. Install dependencies: `npm install`
2. Configure `.env` file with MongoDB connection
3. Seed database: `npm run seed`
4. Start API: `npm start`
5. Test: `curl http://localhost:3000/health`