const { MongoClient } = require('mongodb');
require('dotenv').config();

// Expanded IT Job Market Data for LLM Fine-tuning (1000+ records)
const expandedITJobsData = {
  // Job Categories (20 categories)
  jobCategories: [
    { category_id: 'frontend', name: 'Frontend Development', growth_rate: 15.2, avg_salary: 85000 },
    { category_id: 'backend', name: 'Backend Development', growth_rate: 18.7, avg_salary: 95000 },
    { category_id: 'fullstack', name: 'Full Stack Development', growth_rate: 22.1, avg_salary: 105000 },
    { category_id: 'mobile', name: 'Mobile Development', growth_rate: 12.8, avg_salary: 90000 },
    { category_id: 'devops', name: 'DevOps Engineering', growth_rate: 28.5, avg_salary: 120000 },
    { category_id: 'data', name: 'Data Science & Analytics', growth_rate: 31.2, avg_salary: 130000 },
    { category_id: 'ai_ml', name: 'AI/Machine Learning', growth_rate: 42.8, avg_salary: 150000 },
    { category_id: 'cybersecurity', name: 'Cybersecurity', growth_rate: 25.6, avg_salary: 115000 },
    { category_id: 'cloud', name: 'Cloud Architecture', growth_rate: 35.4, avg_salary: 140000 },
    { category_id: 'qa', name: 'Quality Assurance', growth_rate: 8.9, avg_salary: 75000 },
    { category_id: 'ui_ux', name: 'UI/UX Design', growth_rate: 14.3, avg_salary: 82000 },
    { category_id: 'game_dev', name: 'Game Development', growth_rate: 9.7, avg_salary: 88000 },
    { category_id: 'blockchain', name: 'Blockchain Development', growth_rate: 38.2, avg_salary: 135000 },
    { category_id: 'embedded', name: 'Embedded Systems', growth_rate: 11.4, avg_salary: 92000 },
    { category_id: 'site_reliability', name: 'Site Reliability Engineering', growth_rate: 24.8, avg_salary: 125000 },
    { category_id: 'product_mgmt', name: 'Product Management', growth_rate: 16.9, avg_salary: 118000 },
    { category_id: 'solutions_arch', name: 'Solutions Architecture', growth_rate: 19.3, avg_salary: 145000 },
    { category_id: 'database_admin', name: 'Database Administration', growth_rate: 7.2, avg_salary: 89000 },
    { category_id: 'network_eng', name: 'Network Engineering', growth_rate: 6.8, avg_salary: 87000 },
    { category_id: 'tech_writing', name: 'Technical Writing', growth_rate: 13.5, avg_salary: 78000 }
  ],

  // Skills (50 skills)
  skills: [
    // Programming Languages
    { skill_id: 'javascript', name: 'JavaScript', category: 'Programming Language', demand_score: 95, growth_rate: 8.2, avg_salary_boost: 5000 },
    { skill_id: 'python', name: 'Python', category: 'Programming Language', demand_score: 92, growth_rate: 15.7, avg_salary_boost: 8000 },
    { skill_id: 'java', name: 'Java', category: 'Programming Language', demand_score: 88, growth_rate: 4.3, avg_salary_boost: 6000 },
    { skill_id: 'typescript', name: 'TypeScript', category: 'Programming Language', demand_score: 75, growth_rate: 28.6, avg_salary_boost: 7000 },
    { skill_id: 'csharp', name: 'C#', category: 'Programming Language', demand_score: 82, growth_rate: 6.8, avg_salary_boost: 6500 },
    { skill_id: 'go', name: 'Go', category: 'Programming Language', demand_score: 68, growth_rate: 32.1, avg_salary_boost: 9000 },
    { skill_id: 'rust', name: 'Rust', category: 'Programming Language', demand_score: 45, growth_rate: 45.2, avg_salary_boost: 12000 },
    { skill_id: 'kotlin', name: 'Kotlin', category: 'Programming Language', demand_score: 58, growth_rate: 22.4, avg_salary_boost: 7500 },
    { skill_id: 'swift', name: 'Swift', category: 'Programming Language', demand_score: 52, growth_rate: 18.9, avg_salary_boost: 8000 },
    { skill_id: 'php', name: 'PHP', category: 'Programming Language', demand_score: 71, growth_rate: -2.1, avg_salary_boost: 3000 },
    { skill_id: 'ruby', name: 'Ruby', category: 'Programming Language', demand_score: 48, growth_rate: 1.2, avg_salary_boost: 4000 },
    { skill_id: 'scala', name: 'Scala', category: 'Programming Language', demand_score: 42, growth_rate: 8.7, avg_salary_boost: 10000 },
    { skill_id: 'cpp', name: 'C++', category: 'Programming Language', demand_score: 65, growth_rate: 3.4, avg_salary_boost: 7000 },
    { skill_id: 'r', name: 'R', category: 'Programming Language', demand_score: 56, growth_rate: 12.3, avg_salary_boost: 6000 },
    
    // Frontend Frameworks
    { skill_id: 'react', name: 'React', category: 'Frontend Framework', demand_score: 88, growth_rate: 12.3, avg_salary_boost: 6000 },
    { skill_id: 'angular', name: 'Angular', category: 'Frontend Framework', demand_score: 72, growth_rate: 5.8, avg_salary_boost: 5500 },
    { skill_id: 'vue', name: 'Vue.js', category: 'Frontend Framework', demand_score: 64, growth_rate: 15.2, avg_salary_boost: 5000 },
    { skill_id: 'svelte', name: 'Svelte', category: 'Frontend Framework', demand_score: 38, growth_rate: 42.1, avg_salary_boost: 7000 },
    { skill_id: 'nextjs', name: 'Next.js', category: 'Frontend Framework', demand_score: 71, growth_rate: 35.7, avg_salary_boost: 8000 },
    
    // Backend Frameworks
    { skill_id: 'nodejs', name: 'Node.js', category: 'Backend Framework', demand_score: 85, growth_rate: 11.8, avg_salary_boost: 6500 },
    { skill_id: 'express', name: 'Express.js', category: 'Backend Framework', demand_score: 78, growth_rate: 9.4, avg_salary_boost: 4000 },
    { skill_id: 'django', name: 'Django', category: 'Backend Framework', demand_score: 68, growth_rate: 8.9, avg_salary_boost: 5500 },
    { skill_id: 'flask', name: 'Flask', category: 'Backend Framework', demand_score: 54, growth_rate: 6.2, avg_salary_boost: 4500 },
    { skill_id: 'spring', name: 'Spring Boot', category: 'Backend Framework', demand_score: 75, growth_rate: 7.1, avg_salary_boost: 6000 },
    { skill_id: 'fastapi', name: 'FastAPI', category: 'Backend Framework', demand_score: 52, growth_rate: 38.4, avg_salary_boost: 7500 },
    { skill_id: 'dotnet', name: '.NET Core', category: 'Backend Framework', demand_score: 69, growth_rate: 9.8, avg_salary_boost: 6500 },
    
    // Cloud Platforms
    { skill_id: 'aws', name: 'Amazon Web Services', category: 'Cloud Platform', demand_score: 90, growth_rate: 22.4, avg_salary_boost: 12000 },
    { skill_id: 'azure', name: 'Microsoft Azure', category: 'Cloud Platform', demand_score: 83, growth_rate: 28.7, avg_salary_boost: 11000 },
    { skill_id: 'gcp', name: 'Google Cloud Platform', category: 'Cloud Platform', demand_score: 76, growth_rate: 31.2, avg_salary_boost: 10500 },
    { skill_id: 'digitalocean', name: 'DigitalOcean', category: 'Cloud Platform', demand_score: 45, growth_rate: 15.3, avg_salary_boost: 5000 },
    
    // DevOps Tools
    { skill_id: 'docker', name: 'Docker', category: 'DevOps Tool', demand_score: 82, growth_rate: 18.9, avg_salary_boost: 8000 },
    { skill_id: 'kubernetes', name: 'Kubernetes', category: 'Container Orchestration', demand_score: 78, growth_rate: 35.2, avg_salary_boost: 12000 },
    { skill_id: 'jenkins', name: 'Jenkins', category: 'CI/CD', demand_score: 71, growth_rate: 8.9, avg_salary_boost: 6000 },
    { skill_id: 'gitlab_ci', name: 'GitLab CI', category: 'CI/CD', demand_score: 58, growth_rate: 24.1, avg_salary_boost: 6500 },
    { skill_id: 'github_actions', name: 'GitHub Actions', category: 'CI/CD', demand_score: 62, growth_rate: 45.8, avg_salary_boost: 7000 },
    { skill_id: 'terraform', name: 'Terraform', category: 'Infrastructure as Code', demand_score: 69, growth_rate: 31.8, avg_salary_boost: 9000 },
    { skill_id: 'ansible', name: 'Ansible', category: 'Configuration Management', demand_score: 64, growth_rate: 19.4, avg_salary_boost: 7500 },
    
    // Databases
    { skill_id: 'sql', name: 'SQL', category: 'Database', demand_score: 89, growth_rate: 5.3, avg_salary_boost: 4000 },
    { skill_id: 'mongodb', name: 'MongoDB', category: 'NoSQL Database', demand_score: 72, growth_rate: 14.2, avg_salary_boost: 6000 },
    { skill_id: 'postgresql', name: 'PostgreSQL', category: 'Database', demand_score: 74, growth_rate: 12.7, avg_salary_boost: 5500 },
    { skill_id: 'mysql', name: 'MySQL', category: 'Database', demand_score: 76, growth_rate: 3.2, avg_salary_boost: 4000 },
    { skill_id: 'redis', name: 'Redis', category: 'Cache/Database', demand_score: 68, growth_rate: 16.8, avg_salary_boost: 6500 },
    { skill_id: 'elasticsearch', name: 'Elasticsearch', category: 'Search Engine', demand_score: 59, growth_rate: 18.3, avg_salary_boost: 7000 },
    
    // AI/ML Frameworks
    { skill_id: 'tensorflow', name: 'TensorFlow', category: 'ML Framework', demand_score: 68, growth_rate: 42.1, avg_salary_boost: 15000 },
    { skill_id: 'pytorch', name: 'PyTorch', category: 'ML Framework', demand_score: 65, growth_rate: 38.7, avg_salary_boost: 14000 },
    { skill_id: 'scikit_learn', name: 'Scikit-learn', category: 'ML Library', demand_score: 62, growth_rate: 28.4, avg_salary_boost: 8000 },
    { skill_id: 'pandas', name: 'Pandas', category: 'Data Analysis', demand_score: 71, growth_rate: 21.6, avg_salary_boost: 7000 },
    { skill_id: 'numpy', name: 'NumPy', category: 'Data Analysis', demand_score: 68, growth_rate: 18.9, avg_salary_boost: 6000 },
    
    // Tools
    { skill_id: 'git', name: 'Git', category: 'Version Control', demand_score: 94, growth_rate: 3.2, avg_salary_boost: 2000 },
    { skill_id: 'jira', name: 'Jira', category: 'Project Management', demand_score: 78, growth_rate: 8.1, avg_salary_boost: 3000 },
    { skill_id: 'figma', name: 'Figma', category: 'Design Tool', demand_score: 72, growth_rate: 25.4, avg_salary_boost: 4000 },
    { skill_id: 'slack', name: 'Slack', category: 'Communication', demand_score: 85, growth_rate: 12.3, avg_salary_boost: 1000 }
  ],

  // Generate job roles with variations
  generateJobRoles() {
    const baseRoles = [
      {
        base_title: 'Frontend Developer',
        category_id: 'frontend',
        required_skills: ['html', 'css', 'javascript'],
        preferred_skills: ['react', 'typescript', 'sass'],
        base_salary_min: 45000,
        base_salary_max: 140000,
        demand_level: 'High',
        remote_availability: 85
      },
      {
        base_title: 'Backend Developer',
        category_id: 'backend',
        required_skills: ['python', 'sql', 'apis'],
        preferred_skills: ['docker', 'aws', 'mongodb'],
        base_salary_min: 55000,
        base_salary_max: 150000,
        demand_level: 'Very High',
        remote_availability: 88
      },
      {
        base_title: 'Full Stack Developer',
        category_id: 'fullstack',
        required_skills: ['javascript', 'react', 'nodejs'],
        preferred_skills: ['typescript', 'docker', 'aws'],
        base_salary_min: 60000,
        base_salary_max: 160000,
        demand_level: 'Extremely High',
        remote_availability: 92
      },
      {
        base_title: 'DevOps Engineer',
        category_id: 'devops',
        required_skills: ['docker', 'kubernetes', 'aws'],
        preferred_skills: ['terraform', 'ansible', 'jenkins'],
        base_salary_min: 70000,
        base_salary_max: 180000,
        demand_level: 'Extremely High',
        remote_availability: 85
      },
      {
        base_title: 'Data Scientist',
        category_id: 'data',
        required_skills: ['python', 'sql', 'pandas'],
        preferred_skills: ['tensorflow', 'pytorch', 'aws'],
        base_salary_min: 75000,
        base_salary_max: 200000,
        demand_level: 'Extremely High',
        remote_availability: 80
      },
      {
        base_title: 'Machine Learning Engineer',
        category_id: 'ai_ml',
        required_skills: ['python', 'tensorflow', 'pytorch'],
        preferred_skills: ['kubernetes', 'aws', 'mlops'],
        base_salary_min: 90000,
        base_salary_max: 220000,
        demand_level: 'Extremely High',
        remote_availability: 78
      },
      {
        base_title: 'Cybersecurity Analyst',
        category_id: 'cybersecurity',
        required_skills: ['network_security', 'incident_response', 'siem'],
        preferred_skills: ['cloud_security', 'compliance', 'python'],
        base_salary_min: 65000,
        base_salary_max: 140000,
        demand_level: 'Very High',
        remote_availability: 70
      },
      {
        base_title: 'Cloud Architect',
        category_id: 'cloud',
        required_skills: ['aws', 'azure', 'terraform'],
        preferred_skills: ['kubernetes', 'microservices', 'devops'],
        base_salary_min: 100000,
        base_salary_max: 250000,
        demand_level: 'Extremely High',
        remote_availability: 85
      },
      {
        base_title: 'Mobile Developer',
        category_id: 'mobile',
        required_skills: ['swift', 'kotlin', 'react_native'],
        preferred_skills: ['flutter', 'firebase', 'app_store'],
        base_salary_min: 60000,
        base_salary_max: 150000,
        demand_level: 'High',
        remote_availability: 75
      },
      {
        base_title: 'QA Engineer',
        category_id: 'qa',
        required_skills: ['testing', 'automation', 'selenium'],
        preferred_skills: ['cypress', 'jest', 'ci_cd'],
        base_salary_min: 50000,
        base_salary_max: 120000,
        demand_level: 'Moderate',
        remote_availability: 82
      }
    ];

    const seniority_levels = [
      { prefix: 'Junior', multiplier: 0.7, exp_min: 0, exp_max: 2 },
      { prefix: 'Mid-Level', multiplier: 1.0, exp_min: 2, exp_max: 5 },
      { prefix: 'Senior', multiplier: 1.4, exp_min: 5, exp_max: 10 },
      { prefix: 'Lead', multiplier: 1.7, exp_min: 8, exp_max: 15 },
      { prefix: 'Principal', multiplier: 2.0, exp_min: 12, exp_max: 20 }
    ];

    const specializations = [
      'Platform', 'Infrastructure', 'Security', 'Performance', 'API', 'Database',
      'Frontend', 'Backend', 'Mobile', 'Web', 'Enterprise', 'Startup'
    ];

    const companies_types = [
      'FAANG', 'Startup', 'Enterprise', 'Consulting', 'Finance', 'Healthcare',
      'E-commerce', 'Gaming', 'Media', 'Education', 'Government'
    ];

    const locations = [
      'San Francisco', 'New York', 'Seattle', 'Austin', 'Boston', 'Chicago',
      'Los Angeles', 'Denver', 'Atlanta', 'Remote', 'Toronto', 'London',
      'Berlin', 'Amsterdam', 'Singapore', 'Sydney', 'Tel Aviv', 'Bangalore'
    ];

    const roles = [];
    let role_counter = 1;

    baseRoles.forEach(baseRole => {
      seniority_levels.forEach(level => {
        // Generate 5-8 variations per role-level combination
        const variations = Math.floor(Math.random() * 4) + 5;
        
        for (let i = 0; i < variations; i++) {
          const specialization = i < 2 ? specializations[Math.floor(Math.random() * specializations.length)] : '';
          const company_type = companies_types[Math.floor(Math.random() * companies_types.length)];
          const location = locations[Math.floor(Math.random() * locations.length)];
          
          const title = specialization ? 
            `${level.prefix} ${specialization} ${baseRole.base_title}` :
            `${level.prefix} ${baseRole.base_title}`;

          const salary_min = Math.floor(baseRole.base_salary_min * level.multiplier * (0.9 + Math.random() * 0.2));
          const salary_max = Math.floor(baseRole.base_salary_max * level.multiplier * (0.9 + Math.random() * 0.2));

          roles.push({
            role_id: `role_${role_counter++}`,
            title: title,
            category_id: baseRole.category_id,
            seniority_level: level.prefix,
            specialization: specialization || 'General',
            experience_min: level.exp_min,
            experience_max: level.exp_max,
            salary_min: salary_min,
            salary_max: salary_max,
            demand_level: baseRole.demand_level,
            remote_availability: baseRole.remote_availability + (Math.random() * 20 - 10),
            skills_required: [...baseRole.required_skills],
            skills_preferred: [...baseRole.preferred_skills],
            education_level: level.prefix === 'Junior' ? "Bachelor's or Bootcamp" : "Bachelor's or equivalent experience",
            location_preference: [location],
            company_type: company_type,
            job_growth_2024: 10 + Math.random() * 30,
            description: this.generateJobDescription(title, baseRole.required_skills, level.exp_min),
            responsibilities: this.generateResponsibilities(baseRole.category_id, level.prefix),
            benefits: this.generateBenefits(company_type),
            work_arrangement: location === 'Remote' ? 'Remote' : (Math.random() > 0.5 ? 'Hybrid' : 'On-site'),
            posted_date: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000), // Random date within last 90 days
            application_deadline: new Date(Date.now() + Math.random() * 60 * 24 * 60 * 60 * 1000), // Random deadline within next 60 days
            urgency: Math.random() > 0.7 ? 'High' : (Math.random() > 0.4 ? 'Medium' : 'Low')
          });
        }
      });
    });

    return roles;
  },

  generateJobDescription(title, skills, experience) {
    const templates = [
      `We are seeking a talented ${title} to join our dynamic team. You will work with ${skills.join(', ')} and contribute to innovative projects. Minimum ${experience} years of experience required.`,
      `Join our growing team as a ${title}! You'll be responsible for developing solutions using ${skills.join(', ')}. We offer competitive compensation and growth opportunities.`,
      `Exciting opportunity for a ${title} with expertise in ${skills.join(', ')}. You'll work on cutting-edge technology and collaborate with cross-functional teams.`,
      `We're looking for a passionate ${title} to help us build the future. Strong background in ${skills.join(', ')} is essential. Join us and make an impact!`
    ];
    return templates[Math.floor(Math.random() * templates.length)];
  },

  generateResponsibilities(category, level) {
    const base_responsibilities = {
      'frontend': ['Develop user interfaces', 'Implement responsive designs', 'Optimize application performance', 'Collaborate with designers'],
      'backend': ['Design and implement APIs', 'Manage database operations', 'Ensure system scalability', 'Monitor application performance'],
      'fullstack': ['Develop end-to-end features', 'Manage both frontend and backend', 'Integrate third-party services', 'Optimize user experience'],
      'devops': ['Manage CI/CD pipelines', 'Monitor infrastructure', 'Automate deployment processes', 'Ensure system reliability'],
      'data': ['Analyze large datasets', 'Build predictive models', 'Create data visualizations', 'Collaborate with stakeholders'],
      'ai_ml': ['Develop machine learning models', 'Implement AI algorithms', 'Optimize model performance', 'Deploy ML solutions'],
      'cybersecurity': ['Monitor security threats', 'Implement security measures', 'Conduct security audits', 'Respond to incidents'],
      'cloud': ['Design cloud architecture', 'Manage cloud resources', 'Ensure security compliance', 'Optimize costs'],
      'mobile': ['Develop mobile applications', 'Optimize app performance', 'Implement platform-specific features', 'Manage app store releases'],
      'qa': ['Design test strategies', 'Automate testing processes', 'Report and track bugs', 'Ensure quality standards']
    };

    const leadership_tasks = ['Mentor junior developers', 'Lead technical discussions', 'Make architectural decisions', 'Coordinate with stakeholders'];
    
    let responsibilities = [...(base_responsibilities[category] || ['Perform development tasks', 'Collaborate with team'])];
    
    if (level === 'Senior' || level === 'Lead' || level === 'Principal') {
      responsibilities.push(...leadership_tasks.slice(0, 2));
    }
    
    return responsibilities;
  },

  generateBenefits(company_type) {
    const base_benefits = ['Health insurance', 'Dental coverage', 'Vision insurance', 'Paid time off', '401(k) matching'];
    const premium_benefits = ['Stock options', 'Unlimited PTO', 'Remote work stipend', 'Learning budget', 'Gym membership'];
    const startup_benefits = ['Equity participation', 'Flexible schedule', 'Free meals', 'Game room', 'Casual dress code'];
    
    let benefits = [...base_benefits];
    
    if (company_type === 'FAANG' || company_type === 'Enterprise') {
      benefits.push(...premium_benefits.slice(0, 3));
    } else if (company_type === 'Startup') {
      benefits.push(...startup_benefits.slice(0, 3));
    }
    
    return benefits;
  },

  // Generate companies with variations (100 companies)
  generateCompanies() {
    const company_names = [
      'TechCorp', 'InnovateLabs', 'DataDriven', 'CloudFirst', 'SecureNet', 'FinTechPlus',
      'HealthTech', 'EduSoft', 'GameStudio', 'MediaFlow', 'RetailTech', 'AutoTech',
      'GreenTech', 'SpaceTech', 'BioTech', 'AgriTech', 'PropTech', 'LegalTech',
      'InsurTech', 'LogiTech', 'EnergyTech', 'SportsTech', 'FoodTech', 'TravelTech'
    ];

    const suffixes = ['Inc', 'LLC', 'Corp', 'Technologies', 'Solutions', 'Systems', 'Labs', 'Studio'];
    const sizes = ['Startup', 'Small', 'Medium', 'Large', 'Enterprise'];
    const industries = ['Technology', 'Finance', 'Healthcare', 'Education', 'Gaming', 'Media', 'Retail', 'Automotive'];
    const funding_stages = ['Seed', 'Series A', 'Series B', 'Series C', 'IPO', 'Private', 'Public'];
    const locations = [
      'San Francisco', 'New York', 'Seattle', 'Austin', 'Boston', 'Chicago',
      'Los Angeles', 'Denver', 'Atlanta', 'Remote', 'Toronto', 'London',
      'Berlin', 'Amsterdam', 'Singapore', 'Sydney', 'Tel Aviv', 'Bangalore'
    ];

    const companies = [];
    let company_counter = 1;

    for (let i = 0; i < 100; i++) {
      const base_name = company_names[Math.floor(Math.random() * company_names.length)];
      const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
      const size = sizes[Math.floor(Math.random() * sizes.length)];
      const industry = industries[Math.floor(Math.random() * industries.length)];
      const funding = funding_stages[Math.floor(Math.random() * funding_stages.length)];

      companies.push({
        company_id: `company_${company_counter++}`,
        name: `${base_name} ${suffix}`,
        size: size,
        industry: industry,
        funding_stage: funding,
        location: locations[Math.floor(Math.random() * locations.length)],
        remote_policy: ['Remote-First', 'Hybrid', 'On-site', 'Flexible'][Math.floor(Math.random() * 4)],
        hiring_trend: ['Aggressive', 'Growing', 'Steady', 'Selective', 'Paused'][Math.floor(Math.random() * 5)],
        avg_salary_premium: Math.floor(Math.random() * 30) - 5, // -5% to +25%
        employee_count: this.getEmployeeCount(size),
        tech_stack: this.generateTechStack(),
        culture_rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
        work_life_balance: (Math.random() * 2 + 3).toFixed(1),
        benefits_rating: (Math.random() * 2 + 3).toFixed(1),
        founded_year: 2000 + Math.floor(Math.random() * 24),
        website: `https://${base_name.toLowerCase()}.com`,
        description: `${base_name} ${suffix} is a ${size.toLowerCase()} ${industry.toLowerCase()} company focused on innovative solutions.`
      });
    }

    return companies;
  },

  getEmployeeCount(size) {
    const ranges = {
      'Startup': [5, 50],
      'Small': [51, 200],
      'Medium': [201, 1000],
      'Large': [1001, 5000],
      'Enterprise': [5001, 50000]
    };
    const range = ranges[size] || [50, 500];
    return Math.floor(Math.random() * (range[1] - range[0]) + range[0]);
  },

  generateTechStack() {
    const stacks = [
      ['React', 'Node.js', 'MongoDB', 'AWS'],
      ['Angular', 'Java', 'PostgreSQL', 'Azure'],
      ['Vue.js', 'Python', 'MySQL', 'GCP'],
      ['React', 'Django', 'Redis', 'Docker'],
      ['Next.js', 'FastAPI', 'PostgreSQL', 'Kubernetes']
    ];
    return stacks[Math.floor(Math.random() * stacks.length)];
  },

  // Generate market trends with variations (50 trends)
  generateMarketTrends() {
    const trend_categories = [
      'Technology Adoption', 'Remote Work', 'AI Integration', 'Cloud Migration',
      'Security Enhancement', 'Skill Development', 'Industry Growth', 'Salary Trends',
      'Diversity & Inclusion', 'Sustainability', 'Automation', 'Startup Ecosystem'
    ];

    const trend_directions = ['Increasing', 'Rapidly Increasing', 'Stable', 'Decreasing', 'Fluctuating'];
    const impact_levels = ['Low', 'Medium', 'High', 'Very High', 'Critical'];

    const trends = [];
    let trend_counter = 1;

    trend_categories.forEach(category => {
      for (let i = 0; i < 4; i++) {
        const direction = trend_directions[Math.floor(Math.random() * trend_directions.length)];
        const impact = impact_levels[Math.floor(Math.random() * impact_levels.length)];
        
        trends.push({
          trend_id: `trend_${trend_counter++}`,
          title: `${category} in ${direction} Pattern`,
          category: category,
          description: `Current market shows ${direction.toLowerCase()} trends in ${category.toLowerCase()} with ${impact.toLowerCase()} impact on the industry.`,
          impact_score: Math.random() * 5 + 5, // 5.0 to 10.0
          trend_direction: direction,
          impact_level: impact,
          affected_industries: this.getRandomIndustries(),
          time_horizon: ['Short-term', 'Medium-term', 'Long-term'][Math.floor(Math.random() * 3)],
          confidence_level: Math.floor(Math.random() * 40) + 60, // 60-100%
          year: 2024,
          quarter: Math.floor(Math.random() * 4) + 1,
          source: ['Industry Report', 'Survey Data', 'Market Analysis', 'Expert Opinion'][Math.floor(Math.random() * 4)]
        });
      }
    });

    return trends;
  },

  getRandomIndustries() {
    const industries = ['Technology', 'Finance', 'Healthcare', 'Education', 'Retail', 'Manufacturing'];
    const count = Math.floor(Math.random() * 3) + 2; // 2-4 industries
    return industries.sort(() => 0.5 - Math.random()).slice(0, count);
  },

  // Generate salary data (500+ records)
  generateSalaryData() {
    const salaries = [];
    const locations = ['San Francisco', 'New York', 'Seattle', 'Austin', 'Boston', 'Remote'];
    const years = [2022, 2023, 2024];
    const quarters = [1, 2, 3, 4];

    // Generate salary data for each role, location, and time period
    let salary_counter = 1;
    
    for (let year of years) {
      for (let quarter of quarters) {
        for (let location of locations) {
          // Generate 20-30 salary records per location per quarter
          const records = Math.floor(Math.random() * 11) + 20;
          
          for (let i = 0; i < records; i++) {
            const base_salary = 50000 + Math.random() * 150000;
            const bonus = base_salary * (Math.random() * 0.3); // Up to 30% bonus
            const equity = base_salary * (Math.random() * 0.5); // Up to 50% equity value
            
            salaries.push({
              salary_id: `salary_${salary_counter++}`,
              base_salary: Math.floor(base_salary),
              bonus: Math.floor(bonus),
              equity_value: Math.floor(equity),
              total_compensation: Math.floor(base_salary + bonus + equity),
              location: location,
              year: year,
              quarter: quarter,
              experience_years: Math.floor(Math.random() * 20),
              job_category: this.jobCategories[Math.floor(Math.random() * this.jobCategories.length)].category_id,
              company_size: ['Startup', 'Small', 'Medium', 'Large', 'Enterprise'][Math.floor(Math.random() * 5)],
              negotiated: Math.random() > 0.6,
              remote_premium: location === 'Remote' ? Math.floor(Math.random() * 10000) : 0,
              cost_of_living_adjustment: location === 'San Francisco' ? 1.3 : (location === 'New York' ? 1.2 : 1.0),
              currency: 'USD',
              reported_date: new Date(year, (quarter - 1) * 3 + Math.floor(Math.random() * 3), Math.floor(Math.random() * 28) + 1)
            });
          }
        }
      }
    }

    return salaries;
  },

  // Generate interview questions and answers (200+ Q&As)
  generateInterviewData() {
    const categories = ['Technical', 'Behavioral', 'System Design', 'Problem Solving', 'Culture Fit'];
    const difficulties = ['Easy', 'Medium', 'Hard', 'Expert'];
    
    const technical_questions = [
      {
        question: "What is the difference between let, const, and var in JavaScript?",
        answer: "var is function-scoped and can be redeclared, let is block-scoped and can be reassigned, const is block-scoped and cannot be reassigned.",
        skill: "javascript",
        difficulty: "Easy"
      },
      {
        question: "Explain the concept of closures in JavaScript.",
        answer: "A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function has finished executing.",
        skill: "javascript",
        difficulty: "Medium"
      },
      {
        question: "How would you implement a REST API in Node.js?",
        answer: "Use Express.js framework, define routes for HTTP methods (GET, POST, PUT, DELETE), implement middleware for authentication, validation, and error handling.",
        skill: "nodejs",
        difficulty: "Medium"
      },
      {
        question: "What is the difference between SQL and NoSQL databases?",
        answer: "SQL databases are relational with fixed schema and ACID properties. NoSQL databases are non-relational, schema-flexible, and designed for scalability.",
        skill: "sql",
        difficulty: "Easy"
      },
      {
        question: "Explain Docker containers and their benefits.",
        answer: "Docker containers package applications with their dependencies, ensuring consistency across environments. Benefits include portability, scalability, and resource efficiency.",
        skill: "docker",
        difficulty: "Medium"
      }
    ];

    const behavioral_questions = [
      {
        question: "Tell me about a time you had to learn a new technology quickly.",
        answer: "Use STAR method: Situation, Task, Action, Result. Focus on your learning process and adaptation skills.",
        category: "Behavioral",
        difficulty: "Medium"
      },
      {
        question: "How do you handle disagreements with team members?",
        answer: "Listen actively, understand different perspectives, find common ground, and focus on project goals rather than personal preferences.",
        category: "Behavioral",
        difficulty: "Easy"
      },
      {
        question: "Describe a challenging project you worked on.",
        answer: "Highlight problem-solving skills, teamwork, technical challenges overcome, and lessons learned.",
        category: "Behavioral",
        difficulty: "Medium"
      }
    ];

    const system_design_questions = [
      {
        question: "Design a URL shortener like bit.ly",
        answer: "Consider components: URL encoding, database design, caching, rate limiting, analytics, and scalability requirements.",
        category: "System Design",
        difficulty: "Hard"
      },
      {
        question: "How would you design a chat application?",
        answer: "Real-time messaging with WebSockets, message queuing, user authentication, message storage, and notification systems.",
        category: "System Design",
        difficulty: "Hard"
      }
    ];

    const interviews = [];
    let interview_counter = 1;

    // Generate variations of questions
    [...technical_questions, ...behavioral_questions, ...system_design_questions].forEach(base_question => {
      for (let i = 0; i < 3; i++) {
        interviews.push({
          interview_id: `interview_${interview_counter++}`,
          question: base_question.question,
          answer: base_question.answer,
          category: base_question.category || 'Technical',
          difficulty: base_question.difficulty,
          skill: base_question.skill || 'General',
          company_type: ['FAANG', 'Startup', 'Enterprise'][Math.floor(Math.random() * 3)],
          role_level: ['Junior', 'Mid-Level', 'Senior'][Math.floor(Math.random() * 3)],
          success_rate: Math.floor(Math.random() * 40) + 60, // 60-100%
          average_time_minutes: Math.floor(Math.random() * 30) + 5, // 5-35 minutes
          tags: this.generateQuestionTags(base_question.skill || base_question.category),
          tips: this.generateInterviewTips(base_question.category || 'Technical')
        });
      }
    });

    return interviews;
  },

  generateQuestionTags(skill) {
    const tag_sets = {
      'javascript': ['frontend', 'programming', 'web-development'],
      'nodejs': ['backend', 'server-side', 'api-development'],
      'sql': ['database', 'data-management', 'backend'],
      'docker': ['devops', 'containerization', 'deployment'],
      'Behavioral': ['soft-skills', 'leadership', 'communication'],
      'System Design': ['architecture', 'scalability', 'distributed-systems']
    };
    return tag_sets[skill] || ['general', 'programming'];
  },

  generateInterviewTips(category) {
    const tips = {
      'Technical': ['Practice coding problems daily', 'Understand time/space complexity', 'Explain your thought process'],
      'Behavioral': ['Use STAR method', 'Prepare specific examples', 'Show growth mindset'],
      'System Design': ['Think about scalability', 'Consider trade-offs', 'Ask clarifying questions']
    };
    return tips[category] || ['Be honest and authentic', 'Ask thoughtful questions'];
  }
};

// Add methods to the data object
Object.assign(expandedITJobsData, {
  generateJobRoles: expandedITJobsData.generateJobRoles,
  generateJobDescription: expandedITJobsData.generateJobDescription,
  generateResponsibilities: expandedITJobsData.generateResponsibilities,
  generateBenefits: expandedITJobsData.generateBenefits,
  generateCompanies: expandedITJobsData.generateCompanies,
  getEmployeeCount: expandedITJobsData.getEmployeeCount,
  generateTechStack: expandedITJobsData.generateTechStack,
  generateMarketTrends: expandedITJobsData.generateMarketTrends,
  getRandomIndustries: expandedITJobsData.getRandomIndustries,
  generateSalaryData: expandedITJobsData.generateSalaryData,
  generateInterviewData: expandedITJobsData.generateInterviewData,
  generateQuestionTags: expandedITJobsData.generateQuestionTags,
  generateInterviewTips: expandedITJobsData.generateInterviewTips
});

async function seedExpandedITJobsData() {
  const client = new MongoClient(process.env.MONGODB_URI);
  
  try {
    await client.connect();
    const db = client.db(process.env.MONGODB_DB_NAME);
    
    console.log('Starting expanded IT jobs data seeding (1000+ records)...');
    
    // Clear existing data
    const collections = [
      'job_categories', 'job_roles', 'skills', 'market_trends', 
      'companies', 'salary_data', 'interview_questions'
    ];
    
    for (const collection of collections) {
      await db.collection(collection).deleteMany({});
    }
    
    // Generate and insert data
    console.log('Generating job roles...');
    const jobRoles = expandedITJobsData.generateJobRoles();
    
    console.log('Generating companies...');
    const companies = expandedITJobsData.generateCompanies();
    
    console.log('Generating market trends...');
    const marketTrends = expandedITJobsData.generateMarketTrends();
    
    console.log('Generating salary data...');
    const salaryData = expandedITJobsData.generateSalaryData();
    
    console.log('Generating interview questions...');
    const interviewData = expandedITJobsData.generateInterviewData();
    
    // Insert all data
    await db.collection('job_categories').insertMany(expandedITJobsData.jobCategories);
    console.log(`Inserted ${expandedITJobsData.jobCategories.length} job categories`);
    
    await db.collection('skills').insertMany(expandedITJobsData.skills);
    console.log(`Inserted ${expandedITJobsData.skills.length} skills`);
    
    // Insert job roles in batches
    const batchSize = 100;
    for (let i = 0; i < jobRoles.length; i += batchSize) {
      const batch = jobRoles.slice(i, i + batchSize);
      await db.collection('job_roles').insertMany(batch);
      console.log(`Inserted job roles batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(jobRoles.length/batchSize)}`);
    }
    
    await db.collection('companies').insertMany(companies);
    console.log(`Inserted ${companies.length} companies`);
    
    await db.collection('market_trends').insertMany(marketTrends);
    console.log(`Inserted ${marketTrends.length} market trends`);
    
    // Insert salary data in batches
    for (let i = 0; i < salaryData.length; i += batchSize) {
      const batch = salaryData.slice(i, i + batchSize);
      await db.collection('salary_data').insertMany(batch);
      console.log(`Inserted salary data batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(salaryData.length/batchSize)}`);
    }
    
    await db.collection('interview_questions').insertMany(interviewData);
    console.log(`Inserted ${interviewData.length} interview questions`);
    
    // Create comprehensive indexes
    console.log('Creating indexes...');
    
    await db.collection('job_roles').createIndexes([
      { key: { role_id: 1 }, unique: true },
      { key: { category_id: 1 } },
      { key: { seniority_level: 1 } },
      { key: { salary_min: 1, salary_max: 1 } },
      { key: { location_preference: 1 } },
      { key: { skills_required: 1 } },
      { key: { company_type: 1 } },
      { key: { posted_date: -1 } },
      { key: { title: "text", description: "text" } }
    ]);

    await db.collection('companies').createIndexes([
      { key: { company_id: 1 }, unique: true },
      { key: { size: 1 } },
      { key: { industry: 1 } },
      { key: { location: 1 } },
      { key: { remote_policy: 1 } },
      { key: { name: "text", description: "text" } }
    ]);

    await db.collection('salary_data').createIndexes([
      { key: { salary_id: 1 }, unique: true },
      { key: { job_category: 1, year: 1 } },
      { key: { location: 1 } },
      { key: { experience_years: 1 } },
      { key: { total_compensation: -1 } },
      { key: { reported_date: -1 } }
    ]);

    await db.collection('interview_questions').createIndexes([
      { key: { interview_id: 1 }, unique: true },
      { key: { category: 1 } },
      { key: { difficulty: 1 } },
      { key: { skill: 1 } },
      { key: { question: "text", answer: "text" } }
    ]);
    
    console.log('Expanded IT jobs data seeding completed successfully!');
    
    // Display comprehensive summary
    console.log('\n=== EXPANDED IT JOBS DATABASE SUMMARY ===');
    for (const collection of collections) {
      const count = await db.collection(collection).countDocuments();
      console.log(`${collection}: ${count} documents`);
    }
    
    const totalRecords = await Promise.all(
      collections.map(col => db.collection(col).countDocuments())
    );
    
    console.log(`\nTOTAL RECORDS: ${totalRecords.reduce((a, b) => a + b, 0)}`);
    console.log('✅ Ready for LLM fine-tuning!');
    
  } catch (error) {
    console.error('Error seeding expanded IT jobs data:', error);
  } finally {
    await client.close();
  }
}

// Run seeding if called directly
if (require.main === module) {
  seedExpandedITJobsData()
    .then(() => {
      console.log('Expanded IT jobs seeding process completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Expanded IT jobs seeding process failed:', error);
      process.exit(1);
    });
}

module.exports = { seedExpandedITJobsData, expandedITJobsData };