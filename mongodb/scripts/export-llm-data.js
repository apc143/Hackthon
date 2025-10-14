const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

class LLMDataExporter {
  constructor() {
    this.client = null;
    this.db = null;
  }

  async connect() {
    try {
      this.client = new MongoClient(process.env.MONGODB_URI);
      await this.client.connect();
      this.db = this.client.db(process.env.MONGODB_DB_NAME);
      console.log('Connected to MongoDB for data export');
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

  // Export data in JSONL format for LLM training
  async exportForLLMTraining() {
    try {
      await this.connect();
      
      // Create exports directory
      const exportDir = path.join(__dirname, '..', 'exports');
      if (!fs.existsSync(exportDir)) {
        fs.mkdirSync(exportDir, { recursive: true });
      }

      console.log('Exporting data for LLM fine-tuning...');

      // Export job market conversations
      await this.exportJobMarketConversations(exportDir);
      
      // Export technical Q&A
      await this.exportTechnicalQA(exportDir);
      
      // Export salary analysis conversations
      await this.exportSalaryAnalysis(exportDir);
      
      // Export career guidance conversations
      await this.exportCareerGuidance(exportDir);
      
      // Export company insights
      await this.exportCompanyInsights(exportDir);
      
      // Export skills recommendations
      await this.exportSkillsRecommendations(exportDir);

      console.log('✅ LLM training data export completed!');
      
    } catch (error) {
      console.error('Error exporting LLM training data:', error);
    } finally {
      await this.disconnect();
    }
  }

  async exportJobMarketConversations(exportDir) {
    console.log('Generating job market conversations...');
    
    const roles = await this.db.collection('job_roles').find({}).limit(200).toArray();
    const trends = await this.db.collection('market_trends').find({}).toArray();
    
    const conversations = [];

    // Generate job search conversations
    roles.forEach(role => {
      conversations.push({
        messages: [
          {
            role: "user",
            content: `Tell me about ${role.title} positions. What skills are required and what's the salary range?`
          },
          {
            role: "assistant",
            content: `${role.title} is a ${role.demand_level.toLowerCase()} demand position in the ${role.category_id} field. 

**Key Requirements:**
- Experience: ${role.experience_min}-${role.experience_max} years
- Required skills: ${role.skills_required.join(', ')}
- Preferred skills: ${role.skills_preferred.join(', ')}
- Education: ${role.education_level}

**Compensation:**
- Salary range: $${role.salary_min.toLocaleString()} - $${role.salary_max.toLocaleString()}
- Remote availability: ${role.remote_availability}%
- Work arrangement: ${role.work_arrangement}

**Market Outlook:**
This role shows ${role.job_growth_2024}% growth in 2024. Companies are actively hiring for this position, especially in ${role.location_preference.join(' and ')} areas.

**Application Tips:**
${role.urgency === 'High' ? 'This is a high-urgency position, so apply quickly!' : 'Take time to tailor your application to highlight relevant experience.'}`
          }
        ]
      });

      // Generate skill-specific questions
      role.skills_required.forEach(skill => {
        conversations.push({
          messages: [
            {
              role: "user", 
              content: `How important is ${skill} for ${role.title} roles?`
            },
            {
              role: "assistant",
              content: `${skill} is essential for ${role.title} positions. It's listed as a required skill for this role, which typically pays $${role.salary_min.toLocaleString()} - $${role.salary_max.toLocaleString()}. 

Given the ${role.demand_level.toLowerCase()} demand for this position, having strong ${skill} skills will make you a competitive candidate. I recommend building projects that showcase your ${skill} expertise and staying current with best practices in this technology.

${role.seniority_level} level positions particularly value demonstrated experience with ${skill} in real-world applications.`
            }
          ]
        });
      });
    });

    // Generate market trend conversations
    trends.forEach(trend => {
      conversations.push({
        messages: [
          {
            role: "user",
            content: `What's the current trend in ${trend.category}?`
          },
          {
            role: "assistant", 
            content: `The ${trend.category} sector is currently showing a ${trend.trend_direction.toLowerCase()} pattern with an impact score of ${trend.impact_score.toFixed(1)}/10.

**Key Insights:**
- ${trend.description}
- Impact level: ${trend.impact_level}
- Time horizon: ${trend.time_horizon}
- Confidence level: ${trend.confidence_level}%
- Affected industries: ${trend.affected_industries.join(', ')}

**What this means for job seekers:**
${trend.trend_direction === 'Rapidly Increasing' ? 'This is an excellent time to enter this field with strong growth prospects.' : trend.trend_direction === 'Increasing' ? 'Steady opportunities with good growth potential.' : 'Market is stabilizing, focus on developing core competencies.'}

Source: ${trend.source} (Q${trend.quarter} ${trend.year})`
          }
        ]
      });
    });

    this.writeJSONL(conversations, path.join(exportDir, 'job_market_conversations.jsonl'));
    console.log(`Generated ${conversations.length} job market conversations`);
  }

  async exportTechnicalQA(exportDir) {
    console.log('Generating technical Q&A...');
    
    const skills = await this.db.collection('skills').find({}).toArray();
    const interviews = await this.db.collection('interview_questions').find({}).toArray();
    
    const qa_pairs = [];

    // Generate skill explanations
    skills.forEach(skill => {
      qa_pairs.push({
        messages: [
          {
            role: "user",
            content: `What is ${skill.name} and why is it important?`
          },
          {
            role: "assistant",
            content: `${skill.name} is a ${skill.category.toLowerCase()} with a demand score of ${skill.demand_score}/100 in the current job market.

**Key Details:**
- Category: ${skill.category}
- Market demand: ${skill.demand_score}/100
- Growth rate: ${skill.growth_rate}% year-over-year
- Average salary boost: $${skill.avg_salary_boost.toLocaleString()}

**Why it's important:**
${skill.growth_rate > 20 ? 'This technology is experiencing rapid growth and adoption across the industry.' : skill.growth_rate > 10 ? 'Steady growth indicates consistent demand and career stability.' : 'Mature technology with established industry presence.'}

Learning ${skill.name} can increase your earning potential by approximately $${skill.avg_salary_boost.toLocaleString()} annually and opens opportunities in ${skill.category.toLowerCase()} roles.`
          }
        ]
      });

      // Generate comparison questions
      if (skill.growth_rate > 15) {
        qa_pairs.push({
          messages: [
            {
              role: "user",
              content: `Should I learn ${skill.name} in 2024?`
            },
            {
              role: "assistant",
              content: `Yes, ${skill.name} is an excellent choice for 2024! Here's why:

**Strong Growth Indicators:**
- ${skill.growth_rate}% growth rate (above industry average)
- High demand score: ${skill.demand_score}/100
- Salary premium: $${skill.avg_salary_boost.toLocaleString()}

**Market Position:**
${skill.name} is particularly valuable in ${skill.category.toLowerCase()} roles. The technology is ${skill.growth_rate > 30 ? 'rapidly emerging' : 'steadily growing'} and companies are actively seeking professionals with this expertise.

**Learning Path:**
Start with fundamentals, build practical projects, and consider getting certified if available. The investment in learning ${skill.name} has strong ROI potential.`
            }
          ]
        });
      }
    });

    // Add interview Q&A
    interviews.forEach(interview => {
      qa_pairs.push({
        messages: [
          {
            role: "user",
            content: interview.question
          },
          {
            role: "assistant",
            content: `${interview.answer}

**Interview Context:**
- Category: ${interview.category}
- Difficulty: ${interview.difficulty}
- Success rate: ${interview.success_rate}%
- Average time: ${interview.average_time_minutes} minutes
- Best for: ${interview.role_level} level positions

**Additional Tips:**
${interview.tips.map(tip => `• ${tip}`).join('\n')}

This question is commonly asked at ${interview.company_type} companies and tests your understanding of ${interview.skill} concepts.`
          }
        ]
      });
    });

    this.writeJSONL(qa_pairs, path.join(exportDir, 'technical_qa.jsonl'));
    console.log(`Generated ${qa_pairs.length} technical Q&A pairs`);
  }

  async exportSalaryAnalysis(exportDir) {
    console.log('Generating salary analysis conversations...');
    
    const salaryData = await this.db.collection('salary_data').find({}).limit(300).toArray();
    const conversations = [];

    // Group salary data by category and location
    const groupedData = {};
    salaryData.forEach(salary => {
      const key = `${salary.job_category}_${salary.location}`;
      if (!groupedData[key]) {
        groupedData[key] = [];
      }
      groupedData[key].push(salary);
    });

    Object.entries(groupedData).forEach(([key, salaries]) => {
      const [category, location] = key.split('_');
      const avgSalary = salaries.reduce((sum, s) => sum + s.total_compensation, 0) / salaries.length;
      const minSalary = Math.min(...salaries.map(s => s.total_compensation));
      const maxSalary = Math.max(...salaries.map(s => s.total_compensation));
      
      conversations.push({
        messages: [
          {
            role: "user",
            content: `What's the salary range for ${category} positions in ${location}?`
          },
          {
            role: "assistant",
            content: `Based on current market data for ${category} positions in ${location}:

**Salary Analysis:**
- Average total compensation: $${Math.floor(avgSalary).toLocaleString()}
- Range: $${minSalary.toLocaleString()} - $${maxSalary.toLocaleString()}
- Sample size: ${salaries.length} data points

**Compensation Breakdown:**
- Base salary typically represents 70-80% of total compensation
- Bonuses average ${Math.floor(avgSalary * 0.15).toLocaleString()}
- Equity/stock options can add significant value

**Location Factors:**
${location === 'San Francisco' ? 'San Francisco offers premium salaries but has high cost of living (30% adjustment factor)' : 
  location === 'New York' ? 'New York provides competitive compensation with 20% cost of living premium' :
  location === 'Remote' ? 'Remote positions often include stipends and may offer location-independent salaries' :
  'This location offers balanced compensation with moderate cost of living'}

**Negotiation Tips:**
- Research shows ${salaries.filter(s => s.negotiated).length}/${salaries.length} professionals successfully negotiated their offers
- Consider total package including benefits, equity, and growth opportunities`
          }
        ]
      });
    });

    this.writeJSONL(conversations, path.join(exportDir, 'salary_analysis.jsonl'));
    console.log(`Generated ${conversations.length} salary analysis conversations`);
  }

  async exportCareerGuidance(exportDir) {
    console.log('Generating career guidance conversations...');
    
    const roles = await this.db.collection('job_roles').find({}).toArray();
    const skills = await this.db.collection('skills').find({}).toArray();
    
    const conversations = [];

    // Generate career path questions
    const seniorityLevels = ['Junior', 'Mid-Level', 'Senior', 'Lead', 'Principal'];
    seniorityLevels.forEach((level, index) => {
      const rolesAtLevel = roles.filter(role => role.seniority_level === level);
      if (rolesAtLevel.length > 0) {
        const avgSalary = rolesAtLevel.reduce((sum, role) => sum + (role.salary_min + role.salary_max) / 2, 0) / rolesAtLevel.length;
        
        conversations.push({
          messages: [
            {
              role: "user",
              content: `What should I expect as a ${level} developer?`
            },
            {
              role: "assistant",
              content: `As a ${level} developer, here's what you can expect:

**Experience Level:**
- Typical experience: ${rolesAtLevel[0]?.experience_min || index * 2}-${rolesAtLevel[0]?.experience_max || (index + 1) * 3} years
- Average compensation: $${Math.floor(avgSalary).toLocaleString()}

**Key Responsibilities:**
${rolesAtLevel[0]?.responsibilities?.slice(0, 3).map(resp => `• ${resp}`).join('\n') || '• Code development and review\n• Technical problem solving\n• Team collaboration'}

**Skills Focus:**
${level === 'Junior' ? 'Focus on building foundational skills, learning best practices, and gaining hands-on experience.' :
  level === 'Mid-Level' ? 'Develop expertise in specific technologies, take on larger projects, and begin mentoring.' :
  level === 'Senior' ? 'Lead technical decisions, architect solutions, and mentor junior developers.' :
  'Drive technical strategy, influence product direction, and lead large-scale initiatives.'}

**Career Growth:**
${index < seniorityLevels.length - 1 ? `Next step: ${seniorityLevels[index + 1]} level with expanded responsibilities and $${Math.floor(avgSalary * 1.3).toLocaleString()}+ compensation` : 'Consider executive or specialist tracks, consulting, or entrepreneurship'}

**Market Demand:**
${rolesAtLevel.filter(role => role.demand_level === 'Extremely High').length} out of ${rolesAtLevel.length} roles at this level show extremely high demand.`
            }
          ]
        });
      }
    });

    // Generate skill learning paths
    const highGrowthSkills = skills.filter(skill => skill.growth_rate > 20).slice(0, 10);
    highGrowthSkills.forEach(skill => {
      conversations.push({
        messages: [
          {
            role: "user",
            content: `How can I learn ${skill.name} effectively?`
          },
          {
            role: "assistant",
            content: `Here's an effective learning path for ${skill.name}:

**Why Learn ${skill.name}:**
- ${skill.growth_rate}% growth rate (high demand)
- $${skill.avg_salary_boost.toLocaleString()} average salary boost
- Category: ${skill.category}

**Learning Strategy:**
1. **Foundation** (Weeks 1-2)
   - Understand core concepts and principles
   - Set up development environment
   - Complete basic tutorials

2. **Practice** (Weeks 3-6)
   - Build 2-3 small projects
   - Join online communities and forums
   - Practice coding challenges

3. **Application** (Weeks 7-10)
   - Contribute to open source projects
   - Build a portfolio project
   - Create technical blog posts

4. **Certification** (Optional)
   - Pursue relevant certifications
   - Attend workshops or conferences
   - Network with professionals

**Resources:**
- Official documentation and tutorials
- Online platforms (Coursera, Udemy, Pluralsight)
- Practice platforms (GitHub, CodePen, Stack Overflow)
- Community meetups and conferences

**Timeline:** 2-3 months for proficiency, 6-12 months for expertise
**ROI:** High - this skill is in the top ${Math.floor(100 - (skill.demand_score - 60) * 2.5)}% of demanded technologies`
          }
        ]
      });
    });

    this.writeJSONL(conversations, path.join(exportDir, 'career_guidance.jsonl'));
    console.log(`Generated ${conversations.length} career guidance conversations`);
  }

  async exportCompanyInsights(exportDir) {
    console.log('Generating company insights...');
    
    const companies = await this.db.collection('companies').find({}).toArray();
    const conversations = [];

    companies.forEach(company => {
      conversations.push({
        messages: [
          {
            role: "user",
            content: `Tell me about working at ${company.name}`
          },
          {
            role: "assistant",
            content: `Here's what you should know about ${company.name}:

**Company Overview:**
- Size: ${company.size} (${company.employee_count.toLocaleString()} employees)
- Industry: ${company.industry}
- Founded: ${company.founded_year}
- Location: ${company.location}

**Work Environment:**
- Remote policy: ${company.remote_policy}
- Culture rating: ${company.culture_rating}/5.0
- Work-life balance: ${company.work_life_balance}/5.0
- Benefits rating: ${company.benefits_rating}/5.0

**Technology Stack:**
${company.tech_stack.map(tech => `• ${tech}`).join('\n')}

**Hiring & Compensation:**
- Hiring trend: ${company.hiring_trend}
- Salary premium: ${company.avg_salary_premium > 0 ? '+' : ''}${company.avg_salary_premium}% vs market average
- Funding stage: ${company.funding_stage}

**What to Expect:**
${company.size === 'Startup' ? 'Fast-paced environment with high growth potential and equity opportunities.' :
  company.size === 'Small' ? 'Close-knit team with diverse responsibilities and direct impact on company success.' :
  company.size === 'Medium' ? 'Balance of structure and agility with good career development opportunities.' :
  company.size === 'Large' ? 'Established processes, extensive resources, and clear career progression paths.' :
  'Enterprise-level stability with comprehensive benefits and global opportunities.'}

**Application Tips:**
${company.hiring_trend === 'Aggressive' ? 'They are actively hiring - great time to apply!' :
  company.hiring_trend === 'Selective' ? 'Competitive process - ensure your application stands out.' :
  'Standard hiring pace - prepare thoroughly for the interview process.'}

Visit: ${company.website}`
          }
        ]
      });
    });

    this.writeJSONL(conversations, path.join(exportDir, 'company_insights.jsonl'));
    console.log(`Generated ${conversations.length} company insights`);
  }

  async exportSkillsRecommendations(exportDir) {
    console.log('Generating skills recommendations...');
    
    const skills = await this.db.collection('skills').find({}).toArray();
    const roles = await this.db.collection('job_roles').find({}).toArray();
    
    const conversations = [];

    // Group skills by category
    const skillsByCategory = {};
    skills.forEach(skill => {
      if (!skillsByCategory[skill.category]) {
        skillsByCategory[skill.category] = [];
      }
      skillsByCategory[skill.category].push(skill);
    });

    Object.entries(skillsByCategory).forEach(([category, categorySkills]) => {
      const topSkills = categorySkills.sort((a, b) => b.demand_score - a.demand_score).slice(0, 5);
      
      conversations.push({
        messages: [
          {
            role: "user",
            content: `What are the most important ${category.toLowerCase()} skills to learn?`
          },
          {
            role: "assistant",
            content: `Here are the top ${category.toLowerCase()} skills to focus on:

${topSkills.map((skill, index) => `**${index + 1}. ${skill.name}**
- Demand score: ${skill.demand_score}/100
- Growth rate: ${skill.growth_rate}%
- Salary boost: $${skill.avg_salary_boost.toLocaleString()}
- Why learn: ${skill.growth_rate > 20 ? 'Rapidly growing technology with high future demand' : skill.demand_score > 85 ? 'Essential skill with consistent high demand' : 'Solid foundational skill for career growth'}`).join('\n\n')}

**Learning Priority:**
1. Start with ${topSkills[0]?.name || 'the highest demand skill'} (highest demand: ${topSkills[0]?.demand_score || 'N/A'}/100)
2. Add ${topSkills[1]?.name || 'complementary skills'} for complementary expertise
3. Consider ${topSkills[2]?.name || 'specialization areas'} for specialization

**Market Context:**
${category} skills are crucial across multiple industries. The average salary boost for mastering these skills ranges from $${Math.min(...categorySkills.map(s => s.avg_salary_boost)).toLocaleString()} to $${Math.max(...categorySkills.map(s => s.avg_salary_boost)).toLocaleString()}.

**Time Investment:**
Plan 3-6 months to achieve proficiency in your chosen primary skill, then expand your skillset systematically.`
          }
        ]
      });
    });

    this.writeJSONL(conversations, path.join(exportDir, 'skills_recommendations.jsonl'));
    console.log(`Generated ${conversations.length} skills recommendations`);
  }

  writeJSONL(data, filePath) {
    const jsonlContent = data.map(item => JSON.stringify(item)).join('\n');
    fs.writeFileSync(filePath, jsonlContent, 'utf8');
  }

  // Export all data as structured JSON for analysis
  async exportStructuredData() {
    await this.connect();
    
    const exportDir = path.join(__dirname, '..', 'exports');
    if (!fs.existsSync(exportDir)) {
      fs.mkdirSync(exportDir, { recursive: true });
    }

    console.log('Exporting structured data...');

    const collections = ['job_categories', 'job_roles', 'skills', 'market_trends', 'companies', 'salary_data', 'interview_questions'];
    
    for (const collection of collections) {
      const data = await this.db.collection(collection).find({}).toArray();
      const filePath = path.join(exportDir, `${collection}.json`);
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      console.log(`Exported ${data.length} records to ${collection}.json`);
    }

    await this.disconnect();
  }
}

// Run export if called directly
if (require.main === module) {
  const exporter = new LLMDataExporter();
  
  const exportType = process.argv[2] || 'llm';
  
  if (exportType === 'llm') {
    exporter.exportForLLMTraining()
      .then(() => {
        console.log('✅ LLM training data export completed');
        process.exit(0);
      })
      .catch((error) => {
        console.error('❌ LLM export failed:', error);
        process.exit(1);
      });
  } else if (exportType === 'structured') {
    exporter.exportStructuredData()
      .then(() => {
        console.log('✅ Structured data export completed');
        process.exit(0);
      })
      .catch((error) => {
        console.error('❌ Structured export failed:', error);
        process.exit(1);
      });
  }
}

module.exports = LLMDataExporter;