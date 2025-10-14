# IT Jobs Market API Documentation

This API provides comprehensive data about IT job market trends, including roles, skills, salaries, and market insights.

## 🚀 Quick Start

1. **Seed the IT jobs data**:
   ```bash
   npm run seed:jobs
   ```

2. **Start the server with IT jobs API**:
   ```bash
   npm run start:jobs
   ```

3. **Test the API**:
   ```bash
   # Get all job roles
   curl http://localhost:3000/api/it-jobs/roles
   
   # PowerShell (Windows)
   Invoke-WebRequest -Uri "http://localhost:3000/api/it-jobs/roles"
   ```

## 📊 API Endpoints

### Job Categories
- **GET** `/api/it-jobs/categories` - Get all IT job categories with growth rates

### Job Roles
- **GET** `/api/it-jobs/roles` - Get all job roles (with filters)
- **GET** `/api/it-jobs/roles/:roleId` - Get specific job role details

**Query Parameters for `/api/it-jobs/roles`**:
- `category` - Filter by job category (e.g., 'frontend', 'backend')
- `experience_min` - Minimum experience required
- `experience_max` - Maximum experience required
- `salary_min` - Minimum salary
- `demand_level` - Filter by demand level ('High', 'Very High', 'Extremely High')

### Skills
- **GET** `/api/it-jobs/skills` - Get all skills with demand scores
- **GET** `/api/it-jobs/skills/trending` - Get top 10 trending skills

**Query Parameters for `/api/it-jobs/skills`**:
- `category` - Filter by skill category
- `min_demand` - Minimum demand score (0-100)

### Market Trends
- **GET** `/api/it-jobs/trends` - Get current market trends

### Salary Trends
- **GET** `/api/it-jobs/salary-trends` - Get salary trends by role

**Query Parameters**:
- `role_id` - Filter by specific role
- `min_salary` - Minimum average salary

### Companies
- **GET** `/api/it-jobs/companies` - Get company hiring information

### Analytics Endpoints
- **GET** `/api/it-jobs/analytics/top-paying-roles` - Top 10 highest paying roles
- **GET** `/api/it-jobs/analytics/skills-by-demand` - Skills grouped by category with demand metrics
- **GET** `/api/it-jobs/analytics/remote-friendly-roles` - Roles with high remote availability

### Search
- **GET** `/api/it-jobs/search` - Search across roles and skills

**Query Parameters**:
- `q` - Search query (required)
- `type` - Search type: 'roles', 'skills', or 'all' (default: 'roles')

## 📋 Sample Data Overview

### Job Categories (10 categories)
- Frontend Development (15.2% growth)
- Backend Development (18.7% growth)
- Full Stack Development (22.1% growth)
- Mobile Development (12.8% growth)
- DevOps Engineering (28.5% growth)
- Data Science & Analytics (31.2% growth)
- AI/Machine Learning (42.8% growth)
- Cybersecurity (25.6% growth)
- Cloud Architecture (35.4% growth)
- Quality Assurance (8.9% growth)

### Job Roles (10 detailed roles)
Each role includes:
- Experience requirements (min/max years)
- Salary range
- Demand level
- Remote availability percentage
- Required and preferred skills
- Education requirements
- Location preferences

### Skills (15 key skills)
Each skill includes:
- Demand score (0-100)
- Growth rate percentage
- Category classification

### Market Trends (5 major trends)
- Remote Work Adoption
- AI/ML Integration in Software Development
- Enterprise Cloud Migration
- Enhanced Cybersecurity Requirements
- Low-Code/No-Code Platform Growth

## 💡 Example API Calls

### Get High-Demand Frontend Roles
```bash
curl "http://localhost:3000/api/it-jobs/roles?category=frontend&demand_level=High"
```

### Get Skills with High Demand (80+)
```bash
curl "http://localhost:3000/api/it-jobs/skills?min_demand=80"
```

### Search for Python-related Jobs
```bash
curl "http://localhost:3000/api/it-jobs/search?q=python&type=all"
```

### Get Top Paying Roles
```bash
curl "http://localhost:3000/api/it-jobs/analytics/top-paying-roles"
```

### Get Remote-Friendly Roles
```bash
curl "http://localhost:3000/api/it-jobs/analytics/remote-friendly-roles"
```

## 📈 Sample Responses

### Job Role Response
```json
{
  "role_id": "ml_engineer",
  "title": "Machine Learning Engineer",
  "category_id": "ai_ml",
  "experience_min": 3,
  "experience_max": 8,
  "salary_min": 100000,
  "salary_max": 180000,
  "demand_level": "Extremely High",
  "remote_availability": 78,
  "skills_required": ["Python", "TensorFlow", "PyTorch", "MLOps", "AWS", "Docker"],
  "skills_preferred": ["Kubernetes", "Model Deployment", "AI Ethics"],
  "education_level": "Master's in CS/AI",
  "location_preference": ["Tech Hubs", "Remote"],
  "job_growth_2024": 45.2
}
```

### Skills Response
```json
{
  "skill_id": "python",
  "name": "Python",
  "category": "Programming Language",
  "demand_score": 92,
  "growth_rate": 15.7
}
```

### Market Trend Response
```json
{
  "trend_id": "ai_integration",
  "title": "AI/ML Integration in Software Development",
  "description": "Growing need for developers with AI/ML knowledge",
  "impact_score": 8.8,
  "trend_direction": "Rapidly Increasing",
  "affected_roles": ["ml_engineer", "data_scientist", "fullstack_dev"],
  "year": 2024
}
```

## 🔍 Data Insights

### Highest Growth Areas
1. **AI/Machine Learning** - 42.8% growth
2. **Cloud Architecture** - 35.4% growth
3. **Data Science** - 31.2% growth
4. **DevOps Engineering** - 28.5% growth

### Most In-Demand Skills
1. **JavaScript** - 95 demand score
2. **Git** - 94 demand score
3. **Python** - 92 demand score
4. **AWS** - 90 demand score
5. **SQL** - 89 demand score

### Salary Ranges by Experience
- **Entry Level (0-2 years)**: $45,000 - $65,000
- **Mid Level (3-5 years)**: $70,000 - $130,000
- **Senior Level (5-8 years)**: $90,000 - $180,000
- **Expert Level (8+ years)**: $120,000 - $200,000

### Remote Work Trends
- **90%+ remote availability**: Senior Frontend, Full Stack, DevOps
- **80-89% remote availability**: Data Science, Cloud Architecture
- **70-79% remote availability**: Mobile Development, Cybersecurity

## 🛠️ Development Usage

### Seed All Data (Employee + IT Jobs)
```bash
npm run seed:all
```

### Start Development Server with IT Jobs API
```bash
npm run dev:jobs
```

### Database Collections Created
- `job_categories` - IT job categories
- `job_roles` - Detailed job role information
- `skills` - Technology skills and demand data
- `market_trends` - Current market trends
- `salary_trends` - Salary progression data
- `companies` - Company hiring information

## 🎯 Use Cases

1. **Job Seekers**: Find roles matching their skills and experience
2. **Recruiters**: Understand market demands and salary expectations
3. **Career Planning**: Identify growing skills and career paths
4. **Market Research**: Analyze IT job market trends
5. **Skill Development**: Focus on high-demand, growing technologies

## 🔗 Integration

This API can be integrated with:
- Job boards and career websites
- HR and recruitment platforms
- Learning management systems
- Career counseling applications
- Market research tools

---

**Ready to explore the IT job market data!** Start with the health check and then dive into the various endpoints to discover trends, roles, and opportunities in the tech industry.