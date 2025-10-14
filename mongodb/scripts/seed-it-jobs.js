const { MongoClient } = require('mongodb');
require('dotenv').config();

// IT Job Market Trends Sample Data
const itJobsData = {
  jobCategories: [
    { category_id: 'frontend', name: 'Frontend Development', growth_rate: 15.2 },
    { category_id: 'backend', name: 'Backend Development', growth_rate: 18.7 },
    { category_id: 'fullstack', name: 'Full Stack Development', growth_rate: 22.1 },
    { category_id: 'mobile', name: 'Mobile Development', growth_rate: 12.8 },
    { category_id: 'devops', name: 'DevOps Engineering', growth_rate: 28.5 },
    { category_id: 'data', name: 'Data Science & Analytics', growth_rate: 31.2 },
    { category_id: 'ai_ml', name: 'AI/Machine Learning', growth_rate: 42.8 },
    { category_id: 'cybersecurity', name: 'Cybersecurity', growth_rate: 25.6 },
    { category_id: 'cloud', name: 'Cloud Architecture', growth_rate: 35.4 },
    { category_id: 'qa', name: 'Quality Assurance', growth_rate: 8.9 }
  ],

  jobRoles: [
    {
      role_id: 'jr_frontend',
      title: 'Junior Frontend Developer',
      category_id: 'frontend',
      experience_min: 0,
      experience_max: 2,
      salary_min: 45000,
      salary_max: 65000,
      demand_level: 'High',
      remote_availability: 85,
      skills_required: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'],
      skills_preferred: ['TypeScript', 'SASS', 'Webpack', 'Jest'],
      education_level: 'Bachelor\'s',
      location_preference: ['Remote', 'Major Cities'],
      job_growth_2024: 16.2
    },
    {
      role_id: 'sr_frontend',
      title: 'Senior Frontend Developer',
      category_id: 'frontend',
      experience_min: 5,
      experience_max: 10,
      salary_min: 90000,
      salary_max: 140000,
      demand_level: 'Very High',
      remote_availability: 90,
      skills_required: ['JavaScript', 'TypeScript', 'React', 'Vue.js', 'Node.js', 'GraphQL'],
      skills_preferred: ['Micro-frontends', 'Performance Optimization', 'Team Leadership'],
      education_level: 'Bachelor\'s or equivalent experience',
      location_preference: ['Remote', 'Tech Hubs'],
      job_growth_2024: 14.8
    },
    {
      role_id: 'backend_dev',
      title: 'Backend Developer',
      category_id: 'backend',
      experience_min: 2,
      experience_max: 8,
      salary_min: 70000,
      salary_max: 130000,
      demand_level: 'Very High',
      remote_availability: 88,
      skills_required: ['Python', 'Java', 'Node.js', 'SQL', 'REST APIs', 'Docker'],
      skills_preferred: ['Microservices', 'Kubernetes', 'AWS', 'MongoDB'],
      education_level: 'Bachelor\'s in Computer Science',
      location_preference: ['Remote', 'Major Cities'],
      job_growth_2024: 19.3
    },
    {
      role_id: 'fullstack_dev',
      title: 'Full Stack Developer',
      category_id: 'fullstack',
      experience_min: 3,
      experience_max: 7,
      salary_min: 75000,
      salary_max: 125000,
      demand_level: 'Extremely High',
      remote_availability: 92,
      skills_required: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'SQL', 'Git'],
      skills_preferred: ['TypeScript', 'Docker', 'AWS', 'GraphQL', 'CI/CD'],
      education_level: 'Bachelor\'s or Bootcamp',
      location_preference: ['Remote', 'Startups', 'Tech Companies'],
      job_growth_2024: 23.7
    },
    {
      role_id: 'mobile_dev',
      title: 'Mobile App Developer',
      category_id: 'mobile',
      experience_min: 2,
      experience_max: 6,
      salary_min: 65000,
      salary_max: 120000,
      demand_level: 'High',
      remote_availability: 75,
      skills_required: ['Swift', 'Kotlin', 'React Native', 'Flutter', 'Mobile UI/UX'],
      skills_preferred: ['Cross-platform development', 'App Store optimization'],
      education_level: 'Bachelor\'s in CS or related',
      location_preference: ['Major Cities', 'Remote'],
      job_growth_2024: 13.2
    },
    {
      role_id: 'devops_eng',
      title: 'DevOps Engineer',
      category_id: 'devops',
      experience_min: 3,
      experience_max: 8,
      salary_min: 85000,
      salary_max: 155000,
      demand_level: 'Extremely High',
      remote_availability: 85,
      skills_required: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'Terraform', 'Linux'],
      skills_preferred: ['Ansible', 'Monitoring', 'Security', 'GitOps'],
      education_level: 'Bachelor\'s in Engineering',
      location_preference: ['Remote', 'Tech Hubs'],
      job_growth_2024: 29.1
    },
    {
      role_id: 'data_scientist',
      title: 'Data Scientist',
      category_id: 'data',
      experience_min: 2,
      experience_max: 10,
      salary_min: 80000,
      salary_max: 160000,
      demand_level: 'Extremely High',
      remote_availability: 80,
      skills_required: ['Python', 'R', 'SQL', 'Machine Learning', 'Statistics', 'Pandas'],
      skills_preferred: ['Deep Learning', 'TensorFlow', 'PyTorch', 'Big Data'],
      education_level: 'Master\'s preferred',
      location_preference: ['Major Cities', 'Remote'],
      job_growth_2024: 32.8
    },
    {
      role_id: 'ml_engineer',
      title: 'Machine Learning Engineer',
      category_id: 'ai_ml',
      experience_min: 3,
      experience_max: 8,
      salary_min: 100000,
      salary_max: 180000,
      demand_level: 'Extremely High',
      remote_availability: 78,
      skills_required: ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'AWS', 'Docker'],
      skills_preferred: ['Kubernetes', 'Model Deployment', 'AI Ethics'],
      education_level: 'Master\'s in CS/AI',
      location_preference: ['Tech Hubs', 'Remote'],
      job_growth_2024: 45.2
    },
    {
      role_id: 'cyber_analyst',
      title: 'Cybersecurity Analyst',
      category_id: 'cybersecurity',
      experience_min: 2,
      experience_max: 6,
      salary_min: 70000,
      salary_max: 120000,
      demand_level: 'Very High',
      remote_availability: 70,
      skills_required: ['Network Security', 'Incident Response', 'SIEM', 'Penetration Testing'],
      skills_preferred: ['Cloud Security', 'Compliance', 'Threat Intelligence'],
      education_level: 'Bachelor\'s + Certifications',
      location_preference: ['Major Cities', 'Government'],
      job_growth_2024: 26.8
    },
    {
      role_id: 'cloud_architect',
      title: 'Cloud Solutions Architect',
      category_id: 'cloud',
      experience_min: 5,
      experience_max: 12,
      salary_min: 120000,
      salary_max: 200000,
      demand_level: 'Extremely High',
      remote_availability: 85,
      skills_required: ['AWS', 'Azure', 'GCP', 'Terraform', 'Microservices', 'DevOps'],
      skills_preferred: ['Multi-cloud', 'Cost Optimization', 'Enterprise Architecture'],
      education_level: 'Bachelor\'s + Cloud Certifications',
      location_preference: ['Remote', 'Enterprise Companies'],
      job_growth_2024: 37.5
    }
  ],

  skills: [
    { skill_id: 'javascript', name: 'JavaScript', category: 'Programming Language', demand_score: 95, growth_rate: 8.2 },
    { skill_id: 'python', name: 'Python', category: 'Programming Language', demand_score: 92, growth_rate: 15.7 },
    { skill_id: 'react', name: 'React', category: 'Frontend Framework', demand_score: 88, growth_rate: 12.3 },
    { skill_id: 'nodejs', name: 'Node.js', category: 'Backend Framework', demand_score: 85, growth_rate: 11.8 },
    { skill_id: 'aws', name: 'Amazon Web Services', category: 'Cloud Platform', demand_score: 90, growth_rate: 22.4 },
    { skill_id: 'docker', name: 'Docker', category: 'DevOps Tool', demand_score: 82, growth_rate: 18.9 },
    { skill_id: 'kubernetes', name: 'Kubernetes', category: 'Container Orchestration', demand_score: 78, growth_rate: 35.2 },
    { skill_id: 'typescript', name: 'TypeScript', category: 'Programming Language', demand_score: 75, growth_rate: 28.6 },
    { skill_id: 'sql', name: 'SQL', category: 'Database', demand_score: 89, growth_rate: 5.3 },
    { skill_id: 'mongodb', name: 'MongoDB', category: 'Database', demand_score: 72, growth_rate: 14.2 },
    { skill_id: 'tensorflow', name: 'TensorFlow', category: 'ML Framework', demand_score: 68, growth_rate: 42.1 },
    { skill_id: 'pytorch', name: 'PyTorch', category: 'ML Framework', demand_score: 65, growth_rate: 38.7 },
    { skill_id: 'git', name: 'Git', category: 'Version Control', demand_score: 94, growth_rate: 3.2 },
    { skill_id: 'jenkins', name: 'Jenkins', category: 'CI/CD', demand_score: 71, growth_rate: 8.9 },
    { skill_id: 'terraform', name: 'Terraform', category: 'Infrastructure as Code', demand_score: 69, growth_rate: 31.8 }
  ],

  marketTrends: [
    {
      trend_id: 'remote_work',
      title: 'Remote Work Adoption',
      description: 'Continued high demand for remote-friendly IT positions',
      impact_score: 9.2,
      trend_direction: 'Increasing',
      affected_roles: ['fullstack_dev', 'devops_eng', 'data_scientist'],
      year: 2024
    },
    {
      trend_id: 'ai_integration',
      title: 'AI/ML Integration in Software Development',
      description: 'Growing need for developers with AI/ML knowledge',
      impact_score: 8.8,
      trend_direction: 'Rapidly Increasing',
      affected_roles: ['ml_engineer', 'data_scientist', 'fullstack_dev'],
      year: 2024
    },
    {
      trend_id: 'cloud_migration',
      title: 'Enterprise Cloud Migration',
      description: 'Accelerated cloud adoption driving demand for cloud expertise',
      impact_score: 9.1,
      trend_direction: 'Increasing',
      affected_roles: ['cloud_architect', 'devops_eng', 'backend_dev'],
      year: 2024
    },
    {
      trend_id: 'cybersecurity_focus',
      title: 'Enhanced Cybersecurity Requirements',
      description: 'Increased security awareness driving cybersecurity job growth',
      impact_score: 8.5,
      trend_direction: 'Increasing',
      affected_roles: ['cyber_analyst', 'devops_eng', 'cloud_architect'],
      year: 2024
    },
    {
      trend_id: 'low_code_platforms',
      title: 'Low-Code/No-Code Platform Growth',
      description: 'Rise of citizen developers and platform-based development',
      impact_score: 7.2,
      trend_direction: 'Increasing',
      affected_roles: ['fullstack_dev', 'backend_dev'],
      year: 2024
    }
  ],

  salaryTrends: [
    { role_id: 'ml_engineer', year: 2024, avg_salary: 140000, salary_growth: 12.5, demand_level: 95 },
    { role_id: 'cloud_architect', year: 2024, avg_salary: 160000, salary_growth: 11.8, demand_level: 92 },
    { role_id: 'devops_eng', year: 2024, avg_salary: 120000, salary_growth: 10.2, demand_level: 89 },
    { role_id: 'data_scientist', year: 2024, avg_salary: 120000, salary_growth: 9.8, demand_level: 87 },
    { role_id: 'fullstack_dev', year: 2024, avg_salary: 100000, salary_growth: 8.5, demand_level: 90 },
    { role_id: 'cyber_analyst', year: 2024, avg_salary: 95000, salary_growth: 9.2, demand_level: 82 },
    { role_id: 'backend_dev', year: 2024, avg_salary: 100000, salary_growth: 7.8, demand_level: 85 },
    { role_id: 'sr_frontend', year: 2024, avg_salary: 115000, salary_growth: 7.2, demand_level: 83 },
    { role_id: 'mobile_dev', year: 2024, avg_salary: 92500, salary_growth: 6.8, demand_level: 75 },
    { role_id: 'jr_frontend', year: 2024, avg_salary: 55000, salary_growth: 8.2, demand_level: 78 }
  ],

  companies: [
    { company_id: 'tech_giants', name: 'Tech Giants (FAANG)', hiring_trend: 'Selective', remote_policy: 'Hybrid', avg_salary_premium: 25 },
    { company_id: 'startups', name: 'Tech Startups', hiring_trend: 'Aggressive', remote_policy: 'Remote-First', avg_salary_premium: 10 },
    { company_id: 'consulting', name: 'Consulting Firms', hiring_trend: 'Growing', remote_policy: 'Flexible', avg_salary_premium: 15 },
    { company_id: 'finance', name: 'Financial Services', hiring_trend: 'Steady', remote_policy: 'Hybrid', avg_salary_premium: 20 },
    { company_id: 'healthcare', name: 'Healthcare Tech', hiring_trend: 'Rapid', remote_policy: 'Remote-Friendly', avg_salary_premium: 12 }
  ]
};

async function seedITJobsData() {
  const client = new MongoClient(process.env.MONGODB_URI);
  
  try {
    await client.connect();
    const db = client.db(process.env.MONGODB_DB_NAME);
    
    console.log('Starting IT jobs data seeding...');
    
    // Clear existing IT jobs data
    await db.collection('job_categories').deleteMany({});
    await db.collection('job_roles').deleteMany({});
    await db.collection('skills').deleteMany({});
    await db.collection('market_trends').deleteMany({});
    await db.collection('salary_trends').deleteMany({});
    await db.collection('companies').deleteMany({});
    
    // Insert job categories
    await db.collection('job_categories').insertMany(itJobsData.jobCategories);
    console.log(`Inserted ${itJobsData.jobCategories.length} job categories`);
    
    // Insert job roles
    await db.collection('job_roles').insertMany(itJobsData.jobRoles);
    console.log(`Inserted ${itJobsData.jobRoles.length} job roles`);
    
    // Insert skills
    await db.collection('skills').insertMany(itJobsData.skills);
    console.log(`Inserted ${itJobsData.skills.length} skills`);
    
    // Insert market trends
    await db.collection('market_trends').insertMany(itJobsData.marketTrends);
    console.log(`Inserted ${itJobsData.marketTrends.length} market trends`);
    
    // Insert salary trends
    await db.collection('salary_trends').insertMany(itJobsData.salaryTrends);
    console.log(`Inserted ${itJobsData.salaryTrends.length} salary trends`);
    
    // Insert companies
    await db.collection('companies').insertMany(itJobsData.companies);
    console.log(`Inserted ${itJobsData.companies.length} companies`);
    
    // Create indexes for better performance
    console.log('Creating indexes...');
    
    await db.collection('job_roles').createIndexes([
      { key: { role_id: 1 }, unique: true },
      { key: { category_id: 1 } },
      { key: { demand_level: 1 } },
      { key: { salary_min: 1, salary_max: 1 } },
      { key: { experience_min: 1, experience_max: 1 } }
    ]);

    await db.collection('skills').createIndexes([
      { key: { skill_id: 1 }, unique: true },
      { key: { category: 1 } },
      { key: { demand_score: -1 } },
      { key: { growth_rate: -1 } }
    ]);

    await db.collection('salary_trends').createIndexes([
      { key: { role_id: 1, year: 1 } },
      { key: { avg_salary: -1 } },
      { key: { salary_growth: -1 } }
    ]);
    
    console.log('IT jobs data seeding completed successfully!');
    
    // Display summary
    const collections = ['job_categories', 'job_roles', 'skills', 'market_trends', 'salary_trends', 'companies'];
    console.log('\nIT Jobs Database Summary:');
    for (const collection of collections) {
      const count = await db.collection(collection).countDocuments();
      console.log(`${collection}: ${count} documents`);
    }
    
  } catch (error) {
    console.error('Error seeding IT jobs data:', error);
  } finally {
    await client.close();
  }
}

// Run seeding if called directly
if (require.main === module) {
  seedITJobsData()
    .then(() => {
      console.log('IT jobs seeding process completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('IT jobs seeding process failed:', error);
      process.exit(1);
    });
}

module.exports = { seedITJobsData, itJobsData };