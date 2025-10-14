const { MongoClient } = require('mongodb');
require('dotenv').config();

async function seedDatabase() {
  const client = new MongoClient(process.env.MONGODB_URI);
  
  try {
    await client.connect();
    const db = client.db(process.env.MONGODB_DB_NAME);
    
    console.log('Starting database seeding...');
    
    // Clear existing data
    await db.collection('departments').deleteMany({});
    await db.collection('employees').deleteMany({});
    await db.collection('salaries').deleteMany({});
    await db.collection('titles').deleteMany({});
    await db.collection('dept_emp').deleteMany({});
    await db.collection('dept_manager').deleteMany({});
    
    // Seed departments
    const departments = [
      { dept_no: 'd001', dept_name: 'Marketing' },
      { dept_no: 'd002', dept_name: 'Finance' },
      { dept_no: 'd003', dept_name: 'Human Resources' },
      { dept_no: 'd004', dept_name: 'Production' },
      { dept_no: 'd005', dept_name: 'Development' },
      { dept_no: 'd006', dept_name: 'Quality Management' },
      { dept_no: 'd007', dept_name: 'Sales' },
      { dept_no: 'd008', dept_name: 'Research' },
      { dept_no: 'd009', dept_name: 'Customer Service' }
    ];
    
    await db.collection('departments').insertMany(departments);
    console.log(`Inserted ${departments.length} departments`);
    
    // Seed employees
    const employees = [
      {
        emp_no: 10001,
        birth_date: new Date('1953-09-02'),
        first_name: 'Georgi',
        last_name: 'Facello',
        gender: 'M',
        hire_date: new Date('1986-06-26')
      },
      {
        emp_no: 10002,
        birth_date: new Date('1964-06-02'),
        first_name: 'Bezalel',
        last_name: 'Simmel',
        gender: 'F',
        hire_date: new Date('1985-11-21')
      },
      {
        emp_no: 10003,
        birth_date: new Date('1959-12-03'),
        first_name: 'Parto',
        last_name: 'Bamford',
        gender: 'M',
        hire_date: new Date('1986-08-28')
      },
      {
        emp_no: 10004,
        birth_date: new Date('1954-05-01'),
        first_name: 'Chirstian',
        last_name: 'Koblick',
        gender: 'M',
        hire_date: new Date('1986-12-01')
      },
      {
        emp_no: 10005,
        birth_date: new Date('1955-01-21'),
        first_name: 'Kyoichi',
        last_name: 'Maliniak',
        gender: 'M',
        hire_date: new Date('1989-09-12')
      },
      {
        emp_no: 10006,
        birth_date: new Date('1953-04-20'),
        first_name: 'Anneke',
        last_name: 'Preusig',
        gender: 'F',
        hire_date: new Date('1989-06-02')
      },
      {
        emp_no: 10007,
        birth_date: new Date('1957-05-23'),
        first_name: 'Tzvetan',
        last_name: 'Zielinski',
        gender: 'F',
        hire_date: new Date('1989-02-10')
      },
      {
        emp_no: 10008,
        birth_date: new Date('1958-02-19'),
        first_name: 'Saniya',
        last_name: 'Kalloufi',
        gender: 'M',
        hire_date: new Date('1994-09-15')
      },
      {
        emp_no: 10009,
        birth_date: new Date('1952-04-19'),
        first_name: 'Sumant',
        last_name: 'Peac',
        gender: 'F',
        hire_date: new Date('1985-02-18')
      },
      {
        emp_no: 10010,
        birth_date: new Date('1963-06-01'),
        first_name: 'Duangkaew',
        last_name: 'Piveteau',
        gender: 'F',
        hire_date: new Date('1989-08-24')
      }
    ];
    
    await db.collection('employees').insertMany(employees);
    console.log(`Inserted ${employees.length} employees`);
    
    // Seed salaries
    const salaries = [
      { emp_no: 10001, salary: 60117, from_date: new Date('1986-06-26'), to_date: new Date('1987-06-26') },
      { emp_no: 10001, salary: 62102, from_date: new Date('1987-06-26'), to_date: new Date('1988-06-25') },
      { emp_no: 10001, salary: 66074, from_date: new Date('1988-06-25'), to_date: new Date('9999-01-01') },
      { emp_no: 10002, salary: 65828, from_date: new Date('1985-11-21'), to_date: new Date('1986-11-21') },
      { emp_no: 10002, salary: 65909, from_date: new Date('1986-11-21'), to_date: new Date('1987-11-20') },
      { emp_no: 10002, salary: 67534, from_date: new Date('1987-11-20'), to_date: new Date('9999-01-01') },
      { emp_no: 10003, salary: 40006, from_date: new Date('1986-08-28'), to_date: new Date('1987-08-28') },
      { emp_no: 10003, salary: 43616, from_date: new Date('1987-08-28'), to_date: new Date('1988-08-27') },
      { emp_no: 10003, salary: 43466, from_date: new Date('1988-08-27'), to_date: new Date('9999-01-01') },
      { emp_no: 10004, salary: 40054, from_date: new Date('1986-12-01'), to_date: new Date('1987-12-01') },
      { emp_no: 10004, salary: 42283, from_date: new Date('1987-12-01'), to_date: new Date('1988-11-30') },
      { emp_no: 10004, salary: 42542, from_date: new Date('1988-11-30'), to_date: new Date('9999-01-01') },
      { emp_no: 10005, salary: 78228, from_date: new Date('1989-09-12'), to_date: new Date('1990-09-12') },
      { emp_no: 10005, salary: 82621, from_date: new Date('1990-09-12'), to_date: new Date('1991-09-12') },
      { emp_no: 10005, salary: 83735, from_date: new Date('1991-09-12'), to_date: new Date('9999-01-01') }
    ];
    
    await db.collection('salaries').insertMany(salaries);
    console.log(`Inserted ${salaries.length} salary records`);
    
    // Seed titles
    const titles = [
      { emp_no: 10001, title: 'Senior Engineer', from_date: new Date('1986-06-26'), to_date: new Date('9999-01-01') },
      { emp_no: 10002, title: 'Staff', from_date: new Date('1996-08-03'), to_date: new Date('9999-01-01') },
      { emp_no: 10003, title: 'Senior Engineer', from_date: new Date('1995-12-03'), to_date: new Date('9999-01-01') },
      { emp_no: 10004, title: 'Engineer', from_date: new Date('1986-12-01'), to_date: new Date('1995-12-01') },
      { emp_no: 10004, title: 'Senior Engineer', from_date: new Date('1995-12-01'), to_date: new Date('9999-01-01') },
      { emp_no: 10005, title: 'Staff', from_date: new Date('1996-09-12'), to_date: new Date('9999-01-01') },
      { emp_no: 10006, title: 'Senior Engineer', from_date: new Date('1990-08-05'), to_date: new Date('9999-01-01') },
      { emp_no: 10007, title: 'Senior Staff', from_date: new Date('1996-02-11'), to_date: new Date('9999-01-01') },
      { emp_no: 10008, title: 'Assistant Engineer', from_date: new Date('1998-03-11'), to_date: new Date('2000-07-31') },
      { emp_no: 10009, title: 'Assistant Engineer', from_date: new Date('1985-02-18'), to_date: new Date('1990-02-18') },
      { emp_no: 10009, title: 'Engineer', from_date: new Date('1990-02-18'), to_date: new Date('1995-02-18') },
      { emp_no: 10009, title: 'Senior Engineer', from_date: new Date('1995-02-18'), to_date: new Date('9999-01-01') },
      { emp_no: 10010, title: 'Engineer', from_date: new Date('1996-11-24'), to_date: new Date('9999-01-01') }
    ];
    
    await db.collection('titles').insertMany(titles);
    console.log(`Inserted ${titles.length} title records`);
    
    // Seed department employees
    const deptEmp = [
      { emp_no: 10001, dept_no: 'd005', from_date: new Date('1986-06-26'), to_date: new Date('9999-01-01') },
      { emp_no: 10002, dept_no: 'd007', from_date: new Date('1996-08-03'), to_date: new Date('9999-01-01') },
      { emp_no: 10003, dept_no: 'd004', from_date: new Date('1995-12-03'), to_date: new Date('9999-01-01') },
      { emp_no: 10004, dept_no: 'd004', from_date: new Date('1986-12-01'), to_date: new Date('9999-01-01') },
      { emp_no: 10005, dept_no: 'd003', from_date: new Date('1989-09-12'), to_date: new Date('9999-01-01') },
      { emp_no: 10006, dept_no: 'd005', from_date: new Date('1989-06-02'), to_date: new Date('9999-01-01') },
      { emp_no: 10007, dept_no: 'd008', from_date: new Date('1989-02-10'), to_date: new Date('9999-01-01') },
      { emp_no: 10008, dept_no: 'd005', from_date: new Date('1998-03-11'), to_date: new Date('2000-07-31') },
      { emp_no: 10009, dept_no: 'd006', from_date: new Date('1985-02-18'), to_date: new Date('9999-01-01') },
      { emp_no: 10010, dept_no: 'd004', from_date: new Date('1996-11-24'), to_date: new Date('9999-01-01') }
    ];
    
    await db.collection('dept_emp').insertMany(deptEmp);
    console.log(`Inserted ${deptEmp.length} department employee records`);
    
    // Seed department managers
    const deptManager = [
      { emp_no: 10002, dept_no: 'd007', from_date: new Date('1996-08-03'), to_date: new Date('9999-01-01') },
      { emp_no: 10004, dept_no: 'd004', from_date: new Date('1995-12-01'), to_date: new Date('9999-01-01') },
      { emp_no: 10005, dept_no: 'd003', from_date: new Date('1996-09-12'), to_date: new Date('9999-01-01') }
    ];
    
    await db.collection('dept_manager').insertMany(deptManager);
    console.log(`Inserted ${deptManager.length} department manager records`);
    
    // Create indexes
    console.log('Creating indexes...');
    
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
    
    console.log('Database seeding completed successfully!');
    
    // Display summary
    const collections = ['employees', 'departments', 'salaries', 'titles', 'dept_emp', 'dept_manager'];
    console.log('\nDatabase Summary:');
    for (const collection of collections) {
      const count = await db.collection(collection).countDocuments();
      console.log(`${collection}: ${count} documents`);
    }
    
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await client.close();
  }
}

// Run seeding if called directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('Seeding process completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seeding process failed:', error);
      process.exit(1);
    });
}

module.exports = seedDatabase;