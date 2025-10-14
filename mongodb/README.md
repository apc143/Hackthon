# MongoDB Employee Database

A Node.js application that converts a traditional SQL employee database to MongoDB, providing a RESTful API for employee management operations.

## 🚀 Features

- **MongoDB Collections**: Employees, departments, salaries, titles, and relationships
- **IT Jobs Market Data**: Comprehensive job trends, skills, and salary information (2,363+ records)
- **LLM Training Data**: 1,204 conversation examples for fine-tuning career guidance AI
- **RESTful API**: Express.js based API with CRUD operations
- **Data Import**: Scripts to import data from SQL/CSV files
- **Sample Data**: Pre-built seed data for testing
- **Database Indexes**: Optimized for performance
- **Environment Configuration**: Configurable database connections

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (v4.4 or higher) - See [MONGODB_SETUP.md](./MONGODB_SETUP.md) for installation guide
- **npm** (comes with Node.js)

## 🔧 Installation

1. **Clone or set up the project**:
   ```bash
   git clone <repository-url>
   cd mongodb-employee-database
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your MongoDB connection details:
   ```env
   MONGODB_URI=mongodb://localhost:27017/employee_db
   MONGODB_DB_NAME=employee_db
   PORT=3000
   NODE_ENV=development
   ```

4. **Ensure MongoDB is running**:
   - **Local MongoDB**: Start your local MongoDB instance
   - **MongoDB Atlas**: Use your Atlas connection string in `.env`

## 🗃️ Database Structure

The application creates six main collections:

### Collections Overview
- **`employees`**: Personal employee information
- **`departments`**: Department data
- **`salaries`**: Salary history for employees
- **`titles`**: Job title history for employees
- **`dept_emp`**: Employee-department relationships
- **`dept_manager`**: Department manager assignments

### Sample Document Structure

**Employee Document**:
```json
{
  "emp_no": 10001,
  "birth_date": "1953-09-02T00:00:00.000Z",
  "first_name": "Georgi",
  "last_name": "Facello",
  "gender": "M",
  "hire_date": "1986-06-26T00:00:00.000Z"
}
```

**Department Document**:
```json
{
  "dept_no": "d005",
  "dept_name": "Development"
}
```

## 🚀 Quick Start

### Option 1: Use Sample Data (Recommended for Testing)

1. **Seed the database with sample data**:
   ```bash
   npm run seed
   ```

2. **Start the API server**:
   ```bash
   # Employee database API
   npm start
   
   # IT Jobs market API (includes employee data)
   npm run start:jobs
   ```

3. **Test the API**:
   ```bash
   # Health check (Linux/macOS)
   curl http://localhost:3000/health
   
   # PowerShell (Windows)
   Invoke-WebRequest -Uri "http://localhost:3000/health"
   
   # Get employees
   curl http://localhost:3000/api/employees
   
   # Get IT job roles
   curl http://localhost:3000/api/it-jobs/roles
   
   # Get trending skills
   curl http://localhost:3000/api/it-jobs/skills/trending
   ```

### Option 2: Import Your Own Data

1. **Prepare your CSV files** in a `data` directory:
   - `employees.csv`
   - `departments.csv`
   - `salaries.csv`
   - `titles.csv`
   - `dept_emp.csv`
   - `dept_manager.csv`

2. **Import the data**:
   ```bash
   npm run import
   ```

3. **Start the server**:
   ```bash
   npm start
   ```

### Option 3: IT Jobs Market Data

1. **Seed with IT jobs market data**:
   ```bash
   # IT jobs data only
   npm run seed:jobs
   
   # Both employee and IT jobs data
   npm run seed:all
   ```

2. **Start the server with IT jobs API**:
   ```bash
   npm run start:jobs
   ```

3. **Explore IT job market endpoints**:
   - Job roles: `http://localhost:3000/api/it-jobs/roles`
   - Trending skills: `http://localhost:3000/api/it-jobs/skills/trending`
   - Market trends: `http://localhost:3000/api/it-jobs/trends`
   - Salary analysis: `http://localhost:3000/api/it-jobs/analytics/top-paying-roles`

## 📡 API Endpoints

### Health Check
- **GET** `/health` - API health status

### Employees
- **GET** `/api/employees` - Get all employees (limited to 100)
- **GET** `/api/employees/:empNo` - Get specific employee

### Departments
- **GET** `/api/departments` - Get all departments

### Salaries
- **GET** `/api/employees/:empNo/salaries` - Get salary history for an employee

### Titles
- **GET** `/api/employees/:empNo/titles` - Get title history for an employee

### IT Jobs Market API
- **GET** `/api/it-jobs/roles` - Get all IT job roles
- **GET** `/api/it-jobs/skills` - Get all technical skills
- **GET** `/api/it-jobs/skills/trending` - Get trending skills
- **GET** `/api/it-jobs/salaries` - Get salary data
- **GET** `/api/it-jobs/companies` - Get company information
- **GET** `/api/it-jobs/trends` - Get market trends
- **GET** `/api/it-jobs/analytics/top-paying-roles` - Get highest paying roles

### 🤖 LLM Training Data Export

This project includes comprehensive LLM training data generation with **1,204 conversation examples** across multiple domains:

```bash
# Export LLM training data in JSONL format
npm run export:llm

# Export structured data for analysis
npm run export:structured
```

**Generated Training Files:**
- `career_counseling.jsonl` - Career guidance conversations (200 examples)
- `technical_interviews.jsonl` - Technical interview Q&A (200 examples)  
- `salary_analysis.jsonl` - Salary and compensation discussions (200 examples)
- `job_market_insights.jsonl` - Market trends and analysis (200 examples)
- `skills_assessment.jsonl` - Skills evaluation conversations (200 examples)
- `career_transitions.jsonl` - Career change guidance (204 examples)

**For detailed LLM fine-tuning instructions, see:** [LLM_TRAINING_GUIDE.md](./LLM_TRAINING_GUIDE.md)

### Example API Usage

```bash
# Get employee 10001
curl http://localhost:3000/api/employees/10001

# Get salary history for employee 10001
curl http://localhost:3000/api/employees/10001/salaries

# Get title history for employee 10001
curl http://localhost:3000/api/employees/10001/titles
```

## 🛠️ Development

### Available Scripts

- `npm start` - Start production server (employee data only)
- `npm run start:jobs` - Start server with IT jobs API
- `npm run dev` - Start development server with nodemon
- `npm run dev:jobs` - Start development server with IT jobs API
- `npm run seed` - Seed database with employee sample data
- `npm run seed:jobs` - Seed database with IT jobs market data
- `npm run seed:all` - Seed both employee and IT jobs data
- `npm run import` - Import data from CSV files
- `npm test` - Run tests
- `npm run lint` - Run ESLint

### Development Server
```bash
npm run dev
```

### VS Code Tasks

Use VS Code Command Palette (`Ctrl+Shift+P`) and run:
- **Tasks: Run Task** → **Start MongoDB Employee API**
- **Tasks: Run Task** → **Seed Database**
- **Tasks: Run Task** → **Import Data**

## 🗄️ Data Import Format

### CSV File Format

Your CSV files should follow this structure:

**employees.csv**:
```csv
emp_no,birth_date,first_name,last_name,gender,hire_date
10001,1953-09-02,Georgi,Facello,M,1986-06-26
```

**departments.csv**:
```csv
dept_no,dept_name
d001,Marketing
```

**salaries.csv**:
```csv
emp_no,salary,from_date,to_date
10001,60117,1986-06-26,1987-06-26
```

### Import Custom Data Directory
```bash
node scripts/import-data.js /path/to/your/data
```

## 🔍 MongoDB Queries

### Example Queries

Connect to MongoDB and try these queries:

```javascript
// Find employees in Development department
db.employees.aggregate([
  {
    $lookup: {
      from: "dept_emp",
      localField: "emp_no",
      foreignField: "emp_no",
      as: "dept_emp"
    }
  },
  {
    $lookup: {
      from: "departments",
      localField: "dept_emp.dept_no",
      foreignField: "dept_no",
      as: "department"
    }
  },
  {
    $match: { "department.dept_name": "Development" }
  }
])

// Find employees with current salary > 80000
db.employees.aggregate([
  {
    $lookup: {
      from: "salaries",
      localField: "emp_no",
      foreignField: "emp_no",
      as: "salaries"
    }
  },
  {
    $match: {
      "salaries.to_date": new Date("9999-01-01"),
      "salaries.salary": { $gt: 80000 }
    }
  }
])
```

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**:
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network connectivity

2. **Port Already in Use**:
   ```bash
   # Change PORT in .env file or kill existing process
   lsof -ti:3000 | xargs kill -9
   ```

3. **Import Fails**:
   - Check CSV file format
   - Ensure data directory exists
   - Verify file permissions

### Database Reset
```bash
# Re-seed with fresh sample data
npm run seed
```

## 📊 Performance Considerations

The application includes optimized indexes:

- **employees**: `emp_no` (unique), `first_name + last_name`, `hire_date`
- **departments**: `dept_no` (unique), `dept_name` (unique)
- **salaries**: `emp_no + from_date`, `salary`
- **titles**: `emp_no + from_date`, `title`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Related Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Node.js MongoDB Driver](https://mongodb.github.io/node-mongodb-native/)
- [Express.js Documentation](https://expressjs.com/)
- [IT Jobs API Documentation](./IT_JOBS_API.md) - Comprehensive guide to the IT jobs market API

---

**Need help?** Check the issues section or create a new issue for support.