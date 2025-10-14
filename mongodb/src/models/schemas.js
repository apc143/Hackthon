// MongoDB Schema Definitions for Employee Database
// These are JSON Schema definitions that can be used for validation

const employeeSchema = {
  bsonType: "object",
  required: ["emp_no", "birth_date", "first_name", "last_name", "gender", "hire_date"],
  properties: {
    emp_no: {
      bsonType: "int",
      description: "Employee number - unique identifier"
    },
    birth_date: {
      bsonType: "date",
      description: "Employee birth date"
    },
    first_name: {
      bsonType: "string",
      maxLength: 14,
      description: "Employee first name"
    },
    last_name: {
      bsonType: "string",
      maxLength: 16,
      description: "Employee last name"
    },
    gender: {
      enum: ["M", "F"],
      description: "Employee gender - M or F"
    },
    hire_date: {
      bsonType: "date",
      description: "Employee hire date"
    }
  }
};

const departmentSchema = {
  bsonType: "object",
  required: ["dept_no", "dept_name"],
  properties: {
    dept_no: {
      bsonType: "string",
      maxLength: 4,
      description: "Department number - unique identifier"
    },
    dept_name: {
      bsonType: "string",
      maxLength: 40,
      description: "Department name"
    }
  }
};

const salarySchema = {
  bsonType: "object",
  required: ["emp_no", "salary", "from_date", "to_date"],
  properties: {
    emp_no: {
      bsonType: "int",
      description: "Employee number reference"
    },
    salary: {
      bsonType: "int",
      minimum: 0,
      description: "Employee salary amount"
    },
    from_date: {
      bsonType: "date",
      description: "Salary effective from date"
    },
    to_date: {
      bsonType: "date",
      description: "Salary effective to date"
    }
  }
};

const titleSchema = {
  bsonType: "object",
  required: ["emp_no", "title", "from_date", "to_date"],
  properties: {
    emp_no: {
      bsonType: "int",
      description: "Employee number reference"
    },
    title: {
      bsonType: "string",
      maxLength: 50,
      description: "Job title"
    },
    from_date: {
      bsonType: "date",
      description: "Title effective from date"
    },
    to_date: {
      bsonType: "date",
      description: "Title effective to date"
    }
  }
};

const deptEmpSchema = {
  bsonType: "object",
  required: ["emp_no", "dept_no", "from_date", "to_date"],
  properties: {
    emp_no: {
      bsonType: "int",
      description: "Employee number reference"
    },
    dept_no: {
      bsonType: "string",
      maxLength: 4,
      description: "Department number reference"
    },
    from_date: {
      bsonType: "date",
      description: "Department assignment from date"
    },
    to_date: {
      bsonType: "date",
      description: "Department assignment to date"
    }
  }
};

const deptManagerSchema = {
  bsonType: "object",
  required: ["emp_no", "dept_no", "from_date", "to_date"],
  properties: {
    emp_no: {
      bsonType: "int",
      description: "Employee number reference"
    },
    dept_no: {
      bsonType: "string",
      maxLength: 4,
      description: "Department number reference"
    },
    from_date: {
      bsonType: "date",
      description: "Manager assignment from date"
    },
    to_date: {
      bsonType: "date",
      description: "Manager assignment to date"
    }
  }
};

module.exports = {
  employeeSchema,
  departmentSchema,
  salarySchema,
  titleSchema,
  deptEmpSchema,
  deptManagerSchema
};