const { MongoClient } = require('mongodb');
const natural = require('natural');

class CareerAnalysisService {
  constructor() {
    this.mongoUrl = process.env.MONGODB_URI || 'mongodb://localhost:27017/employee_db';
    this.dbName = process.env.MONGODB_DB_NAME || 'employee_db';
    this.client = null;
    this.db = null;
  }

  /**
   * Initialize MongoDB connection
   */
  async initialize() {
    try {
      this.client = new MongoClient(this.mongoUrl);
      await this.client.connect();
      this.db = this.client.db(this.dbName);
      console.log('Career Analysis Service: Connected to MongoDB');
    } catch (error) {
      console.error('Failed to connect to MongoDB:', error.message);
      throw error;
    }
  }

  /**
   * Analyze career progression opportunities
   */
  async analyzeCareerProgression(userProfile) {
    const { currentRole, experience, skills, location } = userProfile;
    
    try {
      // Get similar roles from database
      const similarRoles = await this.findSimilarRoles(currentRole, skills);
      
      // Get market trends for current role
      const marketTrends = await this.getMarketTrends(currentRole);
      
      // Analyze salary progression
      const salaryAnalysis = await this.analyzeSalaryProgression(currentRole, experience, location);
      
      // Get skill recommendations
      const skillRecommendations = await this.getSkillRecommendations(currentRole, skills);
      
      // Identify career paths
      const careerPaths = await this.identifyCareerPaths(currentRole, experience);
      
      return {
        currentRoleAnalysis: {
          role: currentRole,
          marketDemand: marketTrends.demand || 'Moderate',
          growthProjection: marketTrends.growth || 'Stable',
          avgSalary: salaryAnalysis.avgSalary,
          salaryRange: salaryAnalysis.range
        },
        careerProgression: {
          nextRoles: careerPaths.nextLevel,
          futureRoles: careerPaths.senior,
          timeline: careerPaths.timeline
        },
        skillAnalysis: {
          currentSkills: skills,
          recommendedSkills: skillRecommendations.recommended,
          emergingSkills: skillRecommendations.emerging,
          aiSkills: skillRecommendations.ai
        },
        marketInsights: {
          trends: marketTrends.trends || [],
          opportunities: marketTrends.opportunities || [],
          challenges: marketTrends.challenges || []
        },
        actionPlan: await this.generateActionPlan(userProfile, skillRecommendations, careerPaths)
      };
    } catch (error) {
      console.error('Error analyzing career progression:', error.message);
      throw error;
    }
  }

  /**
   * Find similar roles in the database
   */
  async findSimilarRoles(currentRole, userSkills) {
    try {
      const jobRoles = this.db.collection('jobRoles');
      
      // Find roles with similar skills
      const similarRoles = await jobRoles.find({
        $or: [
          { title: { $regex: currentRole, $options: 'i' } },
          { requiredSkills: { $in: userSkills } }
        ]
      }).limit(10).toArray();

      return similarRoles.map(role => ({
        title: role.title,
        level: role.level,
        skills: role.requiredSkills,
        similarity: this.calculateSkillSimilarity(userSkills, role.requiredSkills)
      })).sort((a, b) => b.similarity - a.similarity);
    } catch (error) {
      console.error('Error finding similar roles:', error.message);
      return [];
    }
  }

  /**
   * Calculate skill similarity between user skills and job requirements
   */
  calculateSkillSimilarity(userSkills, jobSkills) {
    if (!userSkills || !jobSkills) return 0;
    
    const userSet = new Set(userSkills.map(skill => skill.toLowerCase()));
    const jobSet = new Set(jobSkills.map(skill => skill.toLowerCase()));
    
    const intersection = new Set([...userSet].filter(skill => jobSet.has(skill)));
    const union = new Set([...userSet, ...jobSet]);
    
    return intersection.size / union.size; // Jaccard similarity
  }

  /**
   * Get market trends for a specific role
   */
  async getMarketTrends(role) {
    try {
      const marketTrends = this.db.collection('marketTrends');
      
      const trends = await marketTrends.find({
        $or: [
          { category: { $regex: role, $options: 'i' } },
          { title: { $regex: role, $options: 'i' } }
        ]
      }).toArray();

      if (trends.length === 0) {
        // Return general tech trends if no specific trends found
        const generalTrends = await marketTrends.find({
          category: { $regex: 'general|technology|software', $options: 'i' }
        }).limit(5).toArray();
        
        return this.formatMarketTrends(generalTrends);
      }

      return this.formatMarketTrends(trends);
    } catch (error) {
      console.error('Error getting market trends:', error.message);
      return this.getDefaultMarketTrends();
    }
  }

  /**
   * Format market trends data
   */
  formatMarketTrends(trends) {
    const formatted = {
      demand: 'Moderate',
      growth: 'Stable',
      trends: [],
      opportunities: [],
      challenges: []
    };

    trends.forEach(trend => {
      if (trend.type === 'demand') formatted.demand = trend.level || 'Moderate';
      if (trend.type === 'growth') formatted.growth = trend.projection || 'Stable';
      
      formatted.trends.push(trend.description || trend.title);
      
      if (trend.opportunities) {
        formatted.opportunities.push(...trend.opportunities);
      }
      
      if (trend.challenges) {
        formatted.challenges.push(...trend.challenges);
      }
    });

    return formatted;
  }

  /**
   * Analyze salary progression for role and experience
   */
  async analyzeSalaryProgression(role, experience, location = 'Global') {
    try {
      const salaries = this.db.collection('salaries');
      
      // Find salary data for similar roles and experience
      const salaryData = await salaries.find({
        $and: [
          { jobTitle: { $regex: role, $options: 'i' } },
          { 
            experienceLevel: experience < 2 ? 'Entry' : 
                           experience < 5 ? 'Mid' : 
                           experience < 10 ? 'Senior' : 'Lead'
          }
        ]
      }).toArray();

      if (salaryData.length === 0) {
        return this.getDefaultSalaryAnalysis(role, experience);
      }

      const salaries_amounts = salaryData.map(s => s.salary);
      const avgSalaryUSD = salaries_amounts.reduce((sum, sal) => sum + sal, 0) / salaries_amounts.length;
      const minSalaryUSD = Math.min(...salaries_amounts);
      const maxSalaryUSD = Math.max(...salaries_amounts);

      // Convert all salary values to INR
      return {
        avgSalary: this.convertToINR(Math.round(avgSalaryUSD)),
        range: {
          min: this.convertToINR(Math.round(minSalaryUSD)),
          max: this.convertToINR(Math.round(maxSalaryUSD))
        },
        progression: this.calculateSalaryProgression(salaryData, experience)
      };
    } catch (error) {
      console.error('Error analyzing salary progression:', error.message);
      return this.getDefaultSalaryAnalysis(role, experience);
    }
  }

  /**
   * Calculate salary progression based on experience
   */
  calculateSalaryProgression(salaryData, currentExperience) {
    const experienceLevels = ['Entry', 'Mid', 'Senior', 'Lead'];
    const progression = {};

    experienceLevels.forEach(level => {
      const levelSalaries = salaryData.filter(s => s.experienceLevel === level);
      if (levelSalaries.length > 0) {
        const avgSalaryUSD = levelSalaries.reduce((sum, s) => sum + s.salary, 0) / levelSalaries.length;
        progression[level] = this.convertToINR(Math.round(avgSalaryUSD));
      }
    });

    return progression;
  }

  /**
   * Get skill recommendations based on role and market trends
   */
  async getSkillRecommendations(role, currentSkills) {
    try {
      const skills = this.db.collection('skills');
      const jobRoles = this.db.collection('jobRoles');

      // Get trending skills
      const trendingSkills = await skills.find({
        trend: 'rising'
      }).sort({ demandScore: -1 }).limit(10).toArray();

      // Get AI/ML skills
      const aiSkills = await skills.find({
        category: { $in: ['AI', 'Machine Learning', 'Data Science'] }
      }).sort({ demandScore: -1 }).limit(8).toArray();

      // Get role-specific skills
      const roleSkills = await jobRoles.find({
        title: { $regex: role, $options: 'i' }
      }).toArray();

      const recommendedSkills = this.extractRecommendedSkills(roleSkills, currentSkills);

      return {
        recommended: recommendedSkills,
        emerging: trendingSkills.map(s => ({
          name: s.name,
          category: s.category,
          demandScore: s.demandScore,
          learningTime: s.averageLearningTime || '2-3 months'
        })),
        ai: aiSkills.map(s => ({
          name: s.name,
          category: s.category,
          relevance: this.calculateAISkillRelevance(s.name, role),
          learningTime: s.averageLearningTime || '3-4 months'
        }))
      };
    } catch (error) {
      console.error('Error getting skill recommendations:', error.message);
      return this.getDefaultSkillRecommendations(role);
    }
  }

  /**
   * Extract recommended skills from job roles
   */
  extractRecommendedSkills(roleSkills, currentSkills) {
    const allRequiredSkills = [];
    const currentSkillsLower = currentSkills.map(s => s.toLowerCase());

    roleSkills.forEach(role => {
      if (role.requiredSkills) {
        allRequiredSkills.push(...role.requiredSkills);
      }
    });

    // Count skill frequency and filter out current skills
    const skillCounts = {};
    allRequiredSkills.forEach(skill => {
      const skillLower = skill.toLowerCase();
      if (!currentSkillsLower.includes(skillLower)) {
        skillCounts[skill] = (skillCounts[skill] || 0) + 1;
      }
    });

    // Sort by frequency and return top recommendations
    return Object.entries(skillCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8)
      .map(([skill, count]) => ({
        name: skill,
        demandFrequency: count,
        priority: count > 3 ? 'High' : count > 1 ? 'Medium' : 'Low'
      }));
  }

  /**
   * Calculate AI skill relevance to role
   */
  calculateAISkillRelevance(aiSkill, role) {
    const roleAIMapping = {
      'developer': ['Python', 'TensorFlow', 'PyTorch', 'OpenAI API'],
      'data': ['Python', 'TensorFlow', 'PyTorch', 'scikit-learn', 'Pandas'],
      'product': ['ChatGPT', 'Prompt Engineering', 'AI Ethics'],
      'designer': ['Midjourney', 'DALL-E', 'Figma AI', 'Adobe AI'],
      'marketing': ['ChatGPT', 'Jasper AI', 'Copy.ai', 'Analytics AI'],
      'manager': ['AI Strategy', 'ML Ops', 'AI Ethics', 'Team AI Training']
    };

    const roleLower = role.toLowerCase();
    for (const [roleType, skills] of Object.entries(roleAIMapping)) {
      if (roleLower.includes(roleType)) {
        return skills.includes(aiSkill) ? 'High' : 'Medium';
      }
    }
    
    return 'Medium';
  }

  /**
   * Identify potential career paths
   */
  async identifyCareerPaths(currentRole, experience) {
    try {
      const jobRoles = this.db.collection('jobRoles');
      
      // Define experience levels
      const currentLevel = experience < 2 ? 'Entry' : 
                          experience < 5 ? 'Mid' : 
                          experience < 10 ? 'Senior' : 'Lead';
      
      const nextLevel = currentLevel === 'Entry' ? 'Mid' :
                       currentLevel === 'Mid' ? 'Senior' :
                       currentLevel === 'Senior' ? 'Lead' : 'Executive';

      // Get roles for next level
      const nextLevelRoles = await jobRoles.find({
        level: nextLevel,
        category: { $regex: this.extractRoleCategory(currentRole), $options: 'i' }
      }).limit(5).toArray();

      // Get senior level roles
      const seniorRoles = await jobRoles.find({
        level: { $in: ['Lead', 'Executive', 'Director'] },
        category: { $regex: this.extractRoleCategory(currentRole), $options: 'i' }
      }).limit(5).toArray();

      return {
        nextLevel: nextLevelRoles.map(role => ({
          title: role.title,
          level: role.level,
          timeframe: this.calculateTimeframe(currentLevel, nextLevel),
          requiredSkills: role.requiredSkills,
          salaryRange: role.salaryRange
        })),
        senior: seniorRoles.map(role => ({
          title: role.title,
          level: role.level,
          timeframe: this.calculateTimeframe(currentLevel, role.level),
          requiredSkills: role.requiredSkills,
          salaryRange: role.salaryRange
        })),
        timeline: this.generateCareerTimeline(currentLevel)
      };
    } catch (error) {
      console.error('Error identifying career paths:', error.message);
      return this.getDefaultCareerPaths(currentRole, experience);
    }
  }

  /**
   * Extract role category from role title
   */
  extractRoleCategory(role) {
    const roleLower = role.toLowerCase();
    
    if (roleLower.includes('developer') || roleLower.includes('engineer')) return 'Engineering';
    if (roleLower.includes('data') || roleLower.includes('analyst')) return 'Data';
    if (roleLower.includes('product')) return 'Product';
    if (roleLower.includes('design')) return 'Design';
    if (roleLower.includes('marketing')) return 'Marketing';
    if (roleLower.includes('manager') || roleLower.includes('lead')) return 'Management';
    
    return 'Technology';
  }

  /**
   * Calculate timeframe for career progression
   */
  calculateTimeframe(currentLevel, targetLevel) {
    const progressionMap = {
      'Entry-Mid': '2-3 years',
      'Mid-Senior': '3-5 years',
      'Senior-Lead': '4-6 years',
      'Lead-Executive': '5-8 years'
    };

    return progressionMap[`${currentLevel}-${targetLevel}`] || '3-5 years';
  }

  /**
   * Generate career timeline
   */
  generateCareerTimeline(currentLevel) {
    const timelines = {
      'Entry': {
        '6 months': 'Master current role fundamentals',
        '1 year': 'Take on small leadership tasks',
        '2 years': 'Mentor junior colleagues',
        '3 years': 'Ready for mid-level promotion'
      },
      'Mid': {
        '1 year': 'Lead small projects',
        '2 years': 'Develop specialized expertise',
        '3 years': 'Mentor team members',
        '5 years': 'Ready for senior role'
      },
      'Senior': {
        '1 year': 'Lead major initiatives',
        '2 years': 'Develop strategic thinking',
        '4 years': 'Build external network',
        '6 years': 'Ready for leadership role'
      },
      'Lead': {
        '2 years': 'Expand organizational impact',
        '3 years': 'Develop business acumen',
        '5 years': 'Build industry presence',
        '8 years': 'Ready for executive role'
      }
    };

    return timelines[currentLevel] || timelines['Mid'];
  }

  /**
   * Generate personalized action plan
   */
  async generateActionPlan(userProfile, skillRecommendations, careerPaths) {
    const { currentRole, experience, goals } = userProfile;
    
    const actionPlan = {
      immediate: [], // Next 3 months
      shortTerm: [], // 3-12 months
      longTerm: [] // 1-3 years
    };

    // Immediate actions (0-3 months)
    actionPlan.immediate.push(
      'Complete skills assessment and identify top 3 priority skills',
      'Start learning one AI/ML skill relevant to your role',
      'Join professional communities and networking groups'
    );

    if (skillRecommendations.recommended.length > 0) {
      actionPlan.immediate.push(
        `Begin learning ${skillRecommendations.recommended[0].name} (highest priority skill)`
      );
    }

    // Short-term actions (3-12 months)
    actionPlan.shortTerm.push(
      'Complete 2-3 online courses in priority skills',
      'Work on a portfolio project demonstrating new skills',
      'Seek mentorship or coaching for career development'
    );

    if (skillRecommendations.ai.length > 0) {
      actionPlan.shortTerm.push(
        `Master ${skillRecommendations.ai[0].name} and apply it to current projects`
      );
    }

    if (careerPaths.nextLevel.length > 0) {
      actionPlan.shortTerm.push(
        `Prepare for ${careerPaths.nextLevel[0].title} role by developing required skills`
      );
    }

    // Long-term actions (1-3 years)
    actionPlan.longTerm.push(
      'Build expertise in AI integration for your field',
      'Develop leadership and strategic thinking skills',
      'Establish thought leadership through content creation'
    );

    if (careerPaths.senior.length > 0) {
      actionPlan.longTerm.push(
        `Work towards ${careerPaths.senior[0].title} role through strategic skill development`
      );
    }

    return actionPlan;
  }

  /**
   * Default fallback methods
   */
  getDefaultMarketTrends() {
    return {
      demand: 'Moderate',
      growth: 'Stable',
      trends: [
        'AI integration in traditional roles',
        'Remote work normalization',
        'Increased focus on cybersecurity',
        'Cloud-first architecture adoption'
      ],
      opportunities: [
        'AI-enhanced productivity tools',
        'Cross-functional collaboration',
        'Continuous learning programs'
      ],
      challenges: [
        'Keeping up with rapid tech changes',
        'AI replacing routine tasks',
        'Need for continuous upskilling'
      ]
    };
  }

  /**
   * Convert USD to INR using approximate exchange rate
   * @param {number} usdAmount - Amount in USD
   * @returns {number} Amount in INR
   */
  convertToINR(usdAmount) {
    // Using approximate exchange rate: 1 USD = 83 INR (as of 2024)
    // This should ideally be fetched from a live exchange rate API
    const USD_TO_INR_RATE = 83;
    return Math.round(usdAmount * USD_TO_INR_RATE);
  }

  getDefaultSalaryAnalysis(role, experience) {
    const baseSalary = 70000; // Base salary in USD
    const experienceMultiplier = 1 + (experience * 0.1);
    const avgSalaryUSD = Math.round(baseSalary * experienceMultiplier);
    
    // Convert to INR
    const avgSalary = this.convertToINR(avgSalaryUSD);

    return {
      avgSalary,
      range: {
        min: Math.round(avgSalary * 0.8),
        max: Math.round(avgSalary * 1.4)
      },
      progression: {
        'Entry': this.convertToINR(Math.round(baseSalary * 0.8)),
        'Mid': this.convertToINR(Math.round(baseSalary * 1.2)),
        'Senior': this.convertToINR(Math.round(baseSalary * 1.6)),
        'Lead': this.convertToINR(Math.round(baseSalary * 2.0))
      }
    };
  }

  getDefaultSkillRecommendations(role) {
    return {
      recommended: [
        { name: 'Python', demandFrequency: 5, priority: 'High' },
        { name: 'Cloud Computing', demandFrequency: 4, priority: 'High' },
        { name: 'Data Analysis', demandFrequency: 3, priority: 'Medium' }
      ],
      emerging: [
        { name: 'AI/ML', category: 'Technology', demandScore: 95, learningTime: '3-4 months' },
        { name: 'Kubernetes', category: 'DevOps', demandScore: 88, learningTime: '2-3 months' }
      ],
      ai: [
        { name: 'ChatGPT/GPT APIs', category: 'AI', relevance: 'High', learningTime: '1-2 months' },
        { name: 'Python for AI', category: 'Programming', relevance: 'High', learningTime: '3-4 months' }
      ]
    };
  }

  getDefaultCareerPaths(role, experience) {
    return {
      nextLevel: [
        {
          title: `Senior ${role}`,
          level: 'Senior',
          timeframe: '2-4 years',
          requiredSkills: ['Leadership', 'Advanced Technical Skills'],
          salaryRange: { min: 90000, max: 130000 }
        }
      ],
      senior: [
        {
          title: `${role} Team Lead`,
          level: 'Lead',
          timeframe: '5-7 years',
          requiredSkills: ['Team Management', 'Strategic Planning'],
          salaryRange: { min: 120000, max: 180000 }
        }
      ],
      timeline: this.generateCareerTimeline('Mid')
    };
  }

  /**
   * Close database connection
   */
  async close() {
    if (this.client) {
      await this.client.close();
      console.log('Career Analysis Service: MongoDB connection closed');
    }
  }
}

module.exports = CareerAnalysisService;