const fs = require('fs');
const path = require('path');
const { MongoClient } = require('mongodb');
require('dotenv').config();

class DataImporter {
  constructor() {
    this.client = null;
    this.db = null;
  }

  async connect() {
    try {
      this.client = new MongoClient(process.env.MONGODB_URI);
      await this.client.connect();
      this.db = this.client.db(process.env.MONGODB_DB_NAME);
      console.log('Connected to MongoDB for data import');
    } catch (error) {
      console.error('Failed to connect to MongoDB:', error);
      throw error;
    }
  }

  async disconnect() {
    if (this.client) {
      await this.client.close();
      console.log('Disconnected from MongoDB');
    }
  }

  parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    
    result.push(current.trim());
    return result;
  }

  parseDate(dateString) {
    if (!dateString || dateString === 'NULL') return null;
    // Handle various date formats
    const cleaned = dateString.replace(/['"]/g, '');
    return new Date(cleaned);
  }

  async importEmployees(filePath) {
    try {
      console.log('Importing employees from:', filePath);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const lines = fileContent.split('\n').filter(line => line.trim());
      
      const employees = [];
      
      // Skip header if present
      const startIndex = lines[0].includes('emp_no') ? 1 : 0;
      
      for (let i = startIndex; i < lines.length; i++) {
        const fields = this.parseCSVLine(lines[i]);
        if (fields.length >= 6) {
          const employee = {
            emp_no: parseInt(fields[0]),
            birth_date: this.parseDate(fields[1]),
            first_name: fields[2].replace(/['"]/g, ''),
            last_name: fields[3].replace(/['"]/g, ''),
            gender: fields[4].replace(/['"]/g, ''),
            hire_date: this.parseDate(fields[5])
          };
          
          if (employee.emp_no && employee.first_name && employee.last_name) {
            employees.push(employee);
          }
        }
      }
      
      if (employees.length > 0) {
        await this.db.collection('employees').deleteMany({});
        const result = await this.db.collection('employees').insertMany(employees);
        console.log(`Imported ${result.insertedCount} employees`);
      }
    } catch (error) {
      console.error('Error importing employees:', error);
      throw error;
    }
  }

  async importDepartments(filePath) {
    try {
      console.log('Importing departments from:', filePath);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const lines = fileContent.split('\n').filter(line => line.trim());
      
      const departments = [];
      const startIndex = lines[0].includes('dept_no') ? 1 : 0;
      
      for (let i = startIndex; i < lines.length; i++) {
        const fields = this.parseCSVLine(lines[i]);
        if (fields.length >= 2) {
          const department = {
            dept_no: fields[0].replace(/['"]/g, ''),
            dept_name: fields[1].replace(/['"]/g, '')
          };
          
          if (department.dept_no && department.dept_name) {
            departments.push(department);
          }
        }
      }
      
      if (departments.length > 0) {
        await this.db.collection('departments').deleteMany({});
        const result = await this.db.collection('departments').insertMany(departments);
        console.log(`Imported ${result.insertedCount} departments`);
      }
    } catch (error) {
      console.error('Error importing departments:', error);
      throw error;
    }
  }

  async importSalaries(filePath) {
    try {
      console.log('Importing salaries from:', filePath);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const lines = fileContent.split('\n').filter(line => line.trim());
      
      const salaries = [];
      const startIndex = lines[0].includes('emp_no') ? 1 : 0;
      
      for (let i = startIndex; i < lines.length; i++) {
        const fields = this.parseCSVLine(lines[i]);
        if (fields.length >= 4) {
          const salary = {
            emp_no: parseInt(fields[0]),
            salary: parseInt(fields[1]),
            from_date: this.parseDate(fields[2]),
            to_date: this.parseDate(fields[3])
          };
          
          if (salary.emp_no && salary.salary) {
            salaries.push(salary);
          }
        }
      }
      
      if (salaries.length > 0) {
        await this.db.collection('salaries').deleteMany({});
        
        // Insert in batches to avoid memory issues
        const batchSize = 1000;
        for (let i = 0; i < salaries.length; i += batchSize) {
          const batch = salaries.slice(i, i + batchSize);
          await this.db.collection('salaries').insertMany(batch);
          console.log(`Imported ${Math.min(i + batchSize, salaries.length)} of ${salaries.length} salaries`);
        }
      }
    } catch (error) {
      console.error('Error importing salaries:', error);
      throw error;
    }
  }

  async importTitles(filePath) {
    try {
      console.log('Importing titles from:', filePath);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const lines = fileContent.split('\n').filter(line => line.trim());
      
      const titles = [];
      const startIndex = lines[0].includes('emp_no') ? 1 : 0;
      
      for (let i = startIndex; i < lines.length; i++) {
        const fields = this.parseCSVLine(lines[i]);
        if (fields.length >= 4) {
          const title = {
            emp_no: parseInt(fields[0]),
            title: fields[1].replace(/['"]/g, ''),
            from_date: this.parseDate(fields[2]),
            to_date: this.parseDate(fields[3])
          };
          
          if (title.emp_no && title.title) {
            titles.push(title);
          }
        }
      }
      
      if (titles.length > 0) {
        await this.db.collection('titles').deleteMany({});
        
        // Insert in batches
        const batchSize = 1000;
        for (let i = 0; i < titles.length; i += batchSize) {
          const batch = titles.slice(i, i + batchSize);
          await this.db.collection('titles').insertMany(batch);
          console.log(`Imported ${Math.min(i + batchSize, titles.length)} of ${titles.length} titles`);
        }
      }
    } catch (error) {
      console.error('Error importing titles:', error);
      throw error;
    }
  }

  async importDeptEmp(filePath) {
    try {
      console.log('Importing department employees from:', filePath);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const lines = fileContent.split('\n').filter(line => line.trim());
      
      const deptEmps = [];
      const startIndex = lines[0].includes('emp_no') ? 1 : 0;
      
      for (let i = startIndex; i < lines.length; i++) {
        const fields = this.parseCSVLine(lines[i]);
        if (fields.length >= 4) {
          const deptEmp = {
            emp_no: parseInt(fields[0]),
            dept_no: fields[1].replace(/['"]/g, ''),
            from_date: this.parseDate(fields[2]),
            to_date: this.parseDate(fields[3])
          };
          
          if (deptEmp.emp_no && deptEmp.dept_no) {
            deptEmps.push(deptEmp);
          }
        }
      }
      
      if (deptEmps.length > 0) {
        await this.db.collection('dept_emp').deleteMany({});
        
        // Insert in batches
        const batchSize = 1000;
        for (let i = 0; i < deptEmps.length; i += batchSize) {
          const batch = deptEmps.slice(i, i + batchSize);
          await this.db.collection('dept_emp').insertMany(batch);
          console.log(`Imported ${Math.min(i + batchSize, deptEmps.length)} of ${deptEmps.length} department employees`);
        }
      }
    } catch (error) {
      console.error('Error importing department employees:', error);
      throw error;
    }
  }

  async importDeptManager(filePath) {
    try {
      console.log('Importing department managers from:', filePath);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const lines = fileContent.split('\n').filter(line => line.trim());
      
      const deptManagers = [];
      const startIndex = lines[0].includes('emp_no') ? 1 : 0;
      
      for (let i = startIndex; i < lines.length; i++) {
        const fields = this.parseCSVLine(lines[i]);
        if (fields.length >= 4) {
          const deptManager = {
            emp_no: parseInt(fields[0]),
            dept_no: fields[1].replace(/['"]/g, ''),
            from_date: this.parseDate(fields[2]),
            to_date: this.parseDate(fields[3])
          };
          
          if (deptManager.emp_no && deptManager.dept_no) {
            deptManagers.push(deptManager);
          }
        }
      }
      
      if (deptManagers.length > 0) {
        await this.db.collection('dept_manager').deleteMany({});
        const result = await this.db.collection('dept_manager').insertMany(deptManagers);
        console.log(`Imported ${result.insertedCount} department managers`);
      }
    } catch (error) {
      console.error('Error importing department managers:', error);
      throw error;
    }
  }

  async importAll(dataDir = './data') {
    try {
      await this.connect();
      
      const files = {
        employees: path.join(dataDir, 'employees.csv'),
        departments: path.join(dataDir, 'departments.csv'),
        salaries: path.join(dataDir, 'salaries.csv'),
        titles: path.join(dataDir, 'titles.csv'),
        dept_emp: path.join(dataDir, 'dept_emp.csv'),
        dept_manager: path.join(dataDir, 'dept_manager.csv')
      };
      
      // Import in order (departments first, then employees, then relationships)
      if (fs.existsSync(files.departments)) {
        await this.importDepartments(files.departments);
      }
      
      if (fs.existsSync(files.employees)) {
        await this.importEmployees(files.employees);
      }
      
      if (fs.existsSync(files.salaries)) {
        await this.importSalaries(files.salaries);
      }
      
      if (fs.existsSync(files.titles)) {
        await this.importTitles(files.titles);
      }
      
      if (fs.existsSync(files.dept_emp)) {
        await this.importDeptEmp(files.dept_emp);
      }
      
      if (fs.existsSync(files.dept_manager)) {
        await this.importDeptManager(files.dept_manager);
      }
      
      console.log('Data import completed successfully!');
    } catch (error) {
      console.error('Data import failed:', error);
    } finally {
      await this.disconnect();
    }
  }
}

// Run import if called directly
if (require.main === module) {
  const importer = new DataImporter();
  
  const dataDir = process.argv[2] || './data';
  console.log('Starting data import from directory:', dataDir);
  
  importer.importAll(dataDir)
    .then(() => {
      console.log('Import process completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Import process failed:', error);
      process.exit(1);
    });
}

module.exports = DataImporter;