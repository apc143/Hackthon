class AISkillsService {
  constructor() {
    this.aiSkillsDatabase = this.initializeAISkillsDatabase();
    this.learningPaths = this.initializeLearningPaths();
    this.integrationStrategies = this.initializeIntegrationStrategies();
  }

  /**
   * Initialize comprehensive AI skills database
   */
  initializeAISkillsDatabase() {
    return {
      foundational: [
        {
          name: 'Python for AI',
          category: 'Programming',
          difficulty: 'Beginner',
          timeToLearn: '2-3 months',
          priority: 'Critical',
          applications: ['Data analysis', 'ML model development', 'AI scripting'],
          resources: [
            'Python.org tutorial',
            'Automate the Boring Stuff',
            'Python for Data Science (Coursera)'
          ],
          jobRelevance: {
            'Developer': 95,
            'Data Scientist': 98,
            'Product Manager': 60,
            'Designer': 40,
            'Marketing': 50
          }
        },
        {
          name: 'Data Analysis & Statistics',
          category: 'Analytics',
          difficulty: 'Beginner',
          timeToLearn: '1-2 months',
          priority: 'High',
          applications: ['Data interpretation', 'A/B testing', 'Performance metrics'],
          resources: [
            'Khan Academy Statistics',
            'Statistics for Data Science (edX)',
            'Pandas documentation'
          ],
          jobRelevance: {
            'Developer': 70,
            'Data Scientist': 95,
            'Product Manager': 85,
            'Designer': 60,
            'Marketing': 80
          }
        }
      ],
      
      intermediate: [
        {
          name: 'Machine Learning Fundamentals',
          category: 'ML',
          difficulty: 'Intermediate',
          timeToLearn: '3-4 months',
          priority: 'High',
          applications: ['Predictive modeling', 'Classification', 'Recommendation systems'],
          resources: [
            'Andrew Ng ML Course (Coursera)',
            'Scikit-learn documentation',
            'Fast.ai Practical ML'
          ],
          jobRelevance: {
            'Developer': 80,
            'Data Scientist': 95,
            'Product Manager': 70,
            'Designer': 30,
            'Marketing': 60
          }
        },
        {
          name: 'Natural Language Processing',
          category: 'NLP',
          difficulty: 'Intermediate',
          timeToLearn: '2-3 months',
          priority: 'High',
          applications: ['Chatbots', 'Content analysis', 'Sentiment analysis'],
          resources: [
            'spaCy documentation',
            'NLTK tutorials',
            'Hugging Face course'
          ],
          jobRelevance: {
            'Developer': 75,
            'Data Scientist': 85,
            'Product Manager': 65,
            'Designer': 25,
            'Marketing': 70
          }
        },
        {
          name: 'Computer Vision',
          category: 'CV',
          difficulty: 'Intermediate',
          timeToLearn: '3-4 months',
          priority: 'Medium',
          applications: ['Image recognition', 'Quality control', 'Medical imaging'],
          resources: [
            'OpenCV tutorials',
            'PyTorch Vision',
            'CS231n Stanford course'
          ],
          jobRelevance: {
            'Developer': 70,
            'Data Scientist': 80,
            'Product Manager': 40,
            'Designer': 50,
            'Marketing': 30
          }
        }
      ],
      
      advanced: [
        {
          name: 'Deep Learning',
          category: 'Deep Learning',
          difficulty: 'Advanced',
          timeToLearn: '4-6 months',
          priority: 'High',
          applications: ['Neural networks', 'Complex pattern recognition', 'AI model development'],
          resources: [
            'Deep Learning Specialization (Coursera)',
            'TensorFlow tutorials',
            'PyTorch documentation'
          ],
          jobRelevance: {
            'Developer': 85,
            'Data Scientist': 95,
            'Product Manager': 50,
            'Designer': 20,
            'Marketing': 30
          }
        },
        {
          name: 'Large Language Models (LLMs)',
          category: 'Generative AI',
          difficulty: 'Advanced',
          timeToLearn: '3-5 months',
          priority: 'Critical',
          applications: ['Text generation', 'Code assistance', 'Content creation'],
          resources: [
            'OpenAI API documentation',
            'LangChain tutorials',
            'Hugging Face Transformers'
          ],
          jobRelevance: {
            'Developer': 90,
            'Data Scientist': 85,
            'Product Manager': 80,
            'Designer': 60,
            'Marketing': 85
          }
        }
      ],
      
      practical: [
        {
          name: 'AI APIs Integration',
          category: 'Integration',
          difficulty: 'Beginner',
          timeToLearn: '2-4 weeks',
          priority: 'Critical',
          applications: ['ChatGPT integration', 'Image generation', 'Voice processing'],
          resources: [
            'OpenAI API docs',
            'Google AI Platform',
            'AWS AI Services'
          ],
          jobRelevance: {
            'Developer': 95,
            'Data Scientist': 70,
            'Product Manager': 75,
            'Designer': 80,
            'Marketing': 90
          }
        },
        {
          name: 'Prompt Engineering',
          category: 'Interaction',
          difficulty: 'Beginner',
          timeToLearn: '1-2 months',
          priority: 'Critical',
          applications: ['AI communication', 'Result optimization', 'Workflow automation'],
          resources: [
            'Prompt Engineering Guide',
            'OpenAI Best Practices',
            'LangChain documentation'
          ],
          jobRelevance: {
            'Developer': 80,
            'Data Scientist': 75,
            'Product Manager': 90,
            'Designer': 85,
            'Marketing': 95
          }
        },
        {
          name: 'AI Ethics & Bias',
          category: 'Ethics',
          difficulty: 'Intermediate',
          timeToLearn: '1-2 months',
          priority: 'High',
          applications: ['Responsible AI', 'Bias detection', 'Compliance'],
          resources: [
            'AI Ethics courses',
            'Fairness in ML',
            'Responsible AI practices'
          ],
          jobRelevance: {
            'Developer': 70,
            'Data Scientist': 85,
            'Product Manager': 95,
            'Designer': 60,
            'Marketing': 70
          }
        }
      ],
      
      tools: [
        {
          name: 'GitHub Copilot',
          category: 'Development Tools',
          difficulty: 'Beginner',
          timeToLearn: '1-2 weeks',
          priority: 'High',
          applications: ['Code assistance', 'Productivity enhancement', 'Learning aid'],
          resources: [
            'GitHub Copilot docs',
            'VS Code integration',
            'Best practices guide'
          ],
          jobRelevance: {
            'Developer': 95,
            'Data Scientist': 80,
            'Product Manager': 40,
            'Designer': 20,
            'Marketing': 10
          }
        },
        {
          name: 'ChatGPT/Claude for Work',
          category: 'Productivity',
          difficulty: 'Beginner',
          timeToLearn: '1-2 weeks',
          priority: 'Critical',
          applications: ['Content creation', 'Research', 'Problem solving'],
          resources: [
            'ChatGPT for professionals',
            'Claude documentation',
            'AI productivity workflows'
          ],
          jobRelevance: {
            'Developer': 75,
            'Data Scientist': 70,
            'Product Manager': 95,
            'Designer': 80,
            'Marketing': 95
          }
        }
      ]
    };
  }

  /**
   * Initialize learning paths for different roles
   */
  initializeLearningPaths() {
    return {
      'Software Developer': {
        beginner: [
          'Python for AI',
          'AI APIs Integration',
          'GitHub Copilot',
          'Prompt Engineering'
        ],
        intermediate: [
          'Machine Learning Fundamentals',
          'Natural Language Processing',
          'Deep Learning',
          'AI Ethics & Bias'
        ],
        advanced: [
          'Large Language Models (LLMs)',
          'Computer Vision',
          'MLOps',
          'AI System Architecture'
        ]
      },
      
      'Data Scientist': {
        beginner: [
          'Python for AI',
          'Data Analysis & Statistics',
          'ChatGPT/Claude for Work'
        ],
        intermediate: [
          'Machine Learning Fundamentals',
          'Natural Language Processing',
          'Computer Vision'
        ],
        advanced: [
          'Deep Learning',
          'Large Language Models (LLMs)',
          'Advanced Statistics',
          'AI Research Methods'
        ]
      },
      
      'Product Manager': {
        beginner: [
          'AI APIs Integration',
          'Prompt Engineering',
          'ChatGPT/Claude for Work',
          'Data Analysis & Statistics'
        ],
        intermediate: [
          'Machine Learning Fundamentals',
          'AI Ethics & Bias',
          'AI Product Strategy',
          'User Experience with AI'
        ],
        advanced: [
          'AI Product Roadmapping',
          'AI Business Metrics',
          'Cross-functional AI Leadership',
          'AI Market Analysis'
        ]
      },
      
      'Designer': {
        beginner: [
          'AI APIs Integration',
          'Prompt Engineering',
          'ChatGPT/Claude for Work',
          'AI Design Tools'
        ],
        intermediate: [
          'Computer Vision',
          'AI Ethics & Bias',
          'Human-AI Interaction',
          'AI-Assisted Design'
        ],
        advanced: [
          'AI Design Systems',
          'Generative Design',
          'AI User Research',
          'Ethical Design for AI'
        ]
      },
      
      'Marketing Professional': {
        beginner: [
          'ChatGPT/Claude for Work',
          'Prompt Engineering',
          'AI APIs Integration',
          'Data Analysis & Statistics'
        ],
        intermediate: [
          'Natural Language Processing',
          'AI Content Creation',
          'Marketing Automation with AI',
          'AI Ethics & Bias'
        ],
        advanced: [
          'AI-Driven Marketing Strategy',
          'Personalization Algorithms',
          'AI Analytics and Attribution',
          'AI Marketing Innovation'
        ]
      }
    };
  }

  /**
   * Initialize AI integration strategies by role
   */
  initializeIntegrationStrategies() {
    return {
      'Software Developer': {
        immediate: [
          'Use GitHub Copilot for code assistance',
          'Integrate ChatGPT for debugging help',
          'Automate documentation with AI tools',
          'Use AI for code review assistance'
        ],
        shortTerm: [
          'Build AI-powered features in applications',
          'Implement ML models in production',
          'Create AI-assisted testing frameworks',
          'Develop AI-enhanced user experiences'
        ],
        longTerm: [
          'Lead AI architecture decisions',
          'Mentor team on AI integration',
          'Contribute to AI open source projects',
          'Become AI technical leader'
        ]
      },
      
      'Product Manager': {
        immediate: [
          'Use AI for market research and analysis',
          'Automate reporting and documentation',
          'Enhance user story creation with AI',
          'AI-assisted competitive analysis'
        ],
        shortTerm: [
          'Define AI product requirements',
          'Lead AI feature prioritization',
          'Implement AI-driven user analytics',
          'Develop AI product strategy'
        ],
        longTerm: [
          'Champion AI transformation initiatives',
          'Build AI-first product culture',
          'Lead cross-functional AI teams',
          'Drive AI product innovation'
        ]
      },
      
      'Designer': {
        immediate: [
          'Use AI for rapid prototyping',
          'Generate design variations with AI',
          'Automate repetitive design tasks',
          'AI-assisted user research'
        ],
        shortTerm: [
          'Design AI user interfaces',
          'Create AI-enhanced user journeys',
          'Implement AI-driven personalization',
          'Develop AI design systems'
        ],
        longTerm: [
          'Pioneer AI design methodologies',
          'Lead human-centered AI design',
          'Build AI design team capabilities',
          'Influence AI design standards'
        ]
      },
      
      'Marketing Professional': {
        immediate: [
          'Automate content creation with AI',
          'Use AI for audience analysis',
          'Implement AI chatbots for support',
          'AI-powered social media management'
        ],
        shortTerm: [
          'Develop AI-driven campaigns',
          'Implement predictive analytics',
          'Create personalized content at scale',
          'Build AI marketing workflows'
        ],
        longTerm: [
          'Lead AI marketing transformation',
          'Develop AI marketing strategy',
          'Build AI-native marketing teams',
          'Pioneer new AI marketing channels'
        ]
      }
    };
  }

  /**
   * Get personalized AI skills recommendations
   */
  getPersonalizedRecommendations(userProfile) {
    const { currentRole, experience, currentSkills, careerGoals, timeAvailable } = userProfile;
    
    // Determine user's AI readiness level
    const aiReadiness = this.assessAIReadiness(currentSkills);
    
    // Get role-specific learning path
    const learningPath = this.getLearningPathForRole(currentRole, aiReadiness);
    
    // Customize based on time availability
    const customizedPath = this.customizeForTimeAvailability(learningPath, timeAvailable);
    
    // Add integration strategies
    const integrationStrategy = this.getIntegrationStrategy(currentRole, experience);
    
    return {
      aiReadinessLevel: aiReadiness,
      recommendedSkills: customizedPath,
      learningPlan: this.createLearningPlan(customizedPath, timeAvailable),
      integrationStrategy: integrationStrategy,
      quickWins: this.getQuickWins(currentRole),
      longTermGoals: this.getLongTermGoals(currentRole, careerGoals)
    };
  }

  /**
   * Assess user's AI readiness based on current skills
   */
  assessAIReadiness(currentSkills) {
    const skillsLower = currentSkills.map(skill => skill.toLowerCase());
    
    let score = 0;
    let foundational = 0;
    let technical = 0;
    let advanced = 0;

    // Check foundational skills
    const foundationalSkills = ['python', 'programming', 'statistics', 'data analysis'];
    foundationalSkills.forEach(skill => {
      if (skillsLower.some(userSkill => userSkill.includes(skill))) {
        foundational += 25;
      }
    });

    // Check technical skills
    const technicalSkills = ['machine learning', 'ai', 'data science', 'sql'];
    technicalSkills.forEach(skill => {
      if (skillsLower.some(userSkill => userSkill.includes(skill))) {
        technical += 25;
      }
    });

    // Check advanced skills
    const advancedSkills = ['deep learning', 'tensorflow', 'pytorch', 'nlp'];
    advancedSkills.forEach(skill => {
      if (skillsLower.some(userSkill => userSkill.includes(skill))) {
        advanced += 25;
      }
    });

    score = (foundational * 0.4) + (technical * 0.4) + (advanced * 0.2);

    if (score >= 75) return 'Advanced';
    if (score >= 50) return 'Intermediate';
    if (score >= 25) return 'Beginner';
    return 'Novice';
  }

  /**
   * Get learning path for specific role and readiness level
   */
  getLearningPathForRole(role, readinessLevel) {
    const rolePaths = this.learningPaths[role] || this.learningPaths['Software Developer'];
    const allSkills = [...Object.values(this.aiSkillsDatabase)].flat();
    
    let recommendedSkills = [];
    
    if (readinessLevel === 'Novice' || readinessLevel === 'Beginner') {
      recommendedSkills = rolePaths.beginner || [];
    } else if (readinessLevel === 'Intermediate') {
      recommendedSkills = [...(rolePaths.beginner || []), ...(rolePaths.intermediate || [])];
    } else {
      recommendedSkills = [...(rolePaths.intermediate || []), ...(rolePaths.advanced || [])];
    }

    // Get detailed skill information
    return recommendedSkills.map(skillName => {
      const skill = allSkills.find(s => s.name === skillName);
      return skill || {
        name: skillName,
        category: 'General',
        difficulty: 'Intermediate',
        timeToLearn: '2-3 months',
        priority: 'Medium',
        applications: ['General AI applications'],
        resources: ['Online tutorials'],
        jobRelevance: { [role]: 70 }
      };
    });
  }

  /**
   * Customize learning path based on time availability
   */
  customizeForTimeAvailability(skills, timeAvailable) {
    const timeMapping = {
      '1-2 hours/week': { maxSkills: 2, priorityFilter: ['Critical', 'High'] },
      '3-5 hours/week': { maxSkills: 3, priorityFilter: ['Critical', 'High', 'Medium'] },
      '6-10 hours/week': { maxSkills: 4, priorityFilter: ['Critical', 'High', 'Medium'] },
      '10+ hours/week': { maxSkills: 6, priorityFilter: ['Critical', 'High', 'Medium', 'Low'] }
    };

    const config = timeMapping[timeAvailable] || timeMapping['3-5 hours/week'];
    
    return skills
      .filter(skill => config.priorityFilter.includes(skill.priority))
      .sort((a, b) => {
        const priorityOrder = { 'Critical': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      })
      .slice(0, config.maxSkills);
  }

  /**
   * Create detailed learning plan
   */
  createLearningPlan(skills, timeAvailable) {
    const weeklyHours = this.parseTimeAvailable(timeAvailable);
    const plan = [];
    
    skills.forEach((skill, index) => {
      const timeToLearnWeeks = this.parseTimeToLearn(skill.timeToLearn);
      const hoursPerWeek = Math.min(weeklyHours / skills.length, weeklyHours);
      
      plan.push({
        skill: skill.name,
        category: skill.category,
        priority: skill.priority,
        estimatedWeeks: Math.ceil(timeToLearnWeeks / (hoursPerWeek / 5)), // Assuming 5 hours per week baseline
        hoursPerWeek: Math.round(hoursPerWeek),
        startWeek: index * 2 + 1, // Stagger start times
        resources: skill.resources,
        milestones: this.createMilestones(skill),
        applications: skill.applications
      });
    });

    return plan;
  }

  /**
   * Parse time availability to weekly hours
   */
  parseTimeAvailable(timeAvailable) {
    const mapping = {
      '1-2 hours/week': 1.5,
      '3-5 hours/week': 4,
      '6-10 hours/week': 8,
      '10+ hours/week': 12
    };
    
    return mapping[timeAvailable] || 4;
  }

  /**
   * Parse time to learn to weeks
   */
  parseTimeToLearn(timeToLearn) {
    if (timeToLearn.includes('week')) {
      return parseInt(timeToLearn) || 4;
    }
    if (timeToLearn.includes('month')) {
      const months = parseInt(timeToLearn) || 2;
      return months * 4;
    }
    return 8; // Default to 8 weeks
  }

  /**
   * Create learning milestones for a skill
   */
  createMilestones(skill) {
    const baseMilestones = {
      'Week 1-2': `Understand ${skill.name} fundamentals and setup`,
      'Week 3-4': `Complete basic tutorials and exercises`,
      'Week 5-6': `Work on practical project or application`,
      'Week 7-8': `Apply skill to real-world scenario`
    };

    // Customize based on skill category
    if (skill.category === 'Programming') {
      baseMilestones['Week 3-4'] = 'Write first programs and debug code';
      baseMilestones['Week 5-6'] = 'Build portfolio project';
    } else if (skill.category === 'ML') {
      baseMilestones['Week 3-4'] = 'Train first machine learning model';
      baseMilestones['Week 5-6'] = 'Evaluate model performance and tune parameters';
    }

    return baseMilestones;
  }

  /**
   * Get integration strategy for role and experience level
   */
  getIntegrationStrategy(role, experience) {
    const strategies = this.integrationStrategies[role] || this.integrationStrategies['Software Developer'];
    
    if (experience < 2) {
      return {
        focus: 'Learning and Individual Contribution',
        actions: strategies.immediate,
        timeline: '0-6 months'
      };
    } else if (experience < 5) {
      return {
        focus: 'Integration and Team Collaboration',
        actions: [...strategies.immediate, ...strategies.shortTerm],
        timeline: '6-18 months'
      };
    } else {
      return {
        focus: 'Leadership and Strategic Implementation',
        actions: [...strategies.shortTerm, ...strategies.longTerm],
        timeline: '1-3 years'
      };
    }
  }

  /**
   * Get quick wins for immediate implementation
   */
  getQuickWins(role) {
    const quickWins = {
      'Software Developer': [
        'Install and use GitHub Copilot daily',
        'Use ChatGPT for code explanation and debugging',
        'Automate repetitive tasks with AI scripts',
        'Create AI-assisted documentation'
      ],
      'Product Manager': [
        'Use AI for market research and competitor analysis',
        'Automate user story creation and refinement',
        'Implement AI chatbots for user feedback',
        'Generate product requirement documents with AI'
      ],
      'Designer': [
        'Use AI for rapid wireframe generation',
        'Generate multiple design variations with AI',
        'Automate asset creation and optimization',
        'Use AI for user research synthesis'
      ],
      'Marketing Professional': [
        'Automate social media content creation',
        'Use AI for email marketing optimization',
        'Generate blog posts and articles with AI',
        'Implement AI-powered customer segmentation'
      ]
    };

    return quickWins[role] || quickWins['Software Developer'];
  }

  /**
   * Get long-term goals based on role and career objectives
   */
  getLongTermGoals(role, careerGoals) {
    const goals = {
      'Software Developer': [
        'Become an AI/ML engineering specialist',
        'Lead AI product development teams',
        'Contribute to open-source AI projects',
        'Transition to AI research or AI startup roles'
      ],
      'Product Manager': [
        'Lead AI product strategy and roadmap',
        'Build and manage AI-focused product teams',
        'Become AI product consultant or advisor',
        'Found AI-powered startup or product line'
      ],
      'Designer': [
        'Pioneer human-centered AI design practices',
        'Lead design for AI-powered products',
        'Establish AI design standards and guidelines',
        'Become AI design consultant or researcher'
      ],
      'Marketing Professional': [
        'Lead AI marketing transformation initiatives',
        'Build AI-native marketing organizations',
        'Become AI marketing thought leader',
        'Develop new AI marketing methodologies'
      ]
    };

    let roleGoals = goals[role] || goals['Software Developer'];
    
    // Filter based on career goals if specified
    if (careerGoals && careerGoals.toLowerCase().includes('management')) {
      roleGoals = roleGoals.filter(goal => 
        goal.includes('Lead') || goal.includes('manage') || goal.includes('team')
      );
    } else if (careerGoals && careerGoals.toLowerCase().includes('technical')) {
      roleGoals = roleGoals.filter(goal => 
        goal.includes('engineering') || goal.includes('research') || goal.includes('technical')
      );
    }

    return roleGoals;
  }

  /**
   * Generate comprehensive AI skills roadmap
   */
  generateAISkillsRoadmap(userProfile) {
    const recommendations = this.getPersonalizedRecommendations(userProfile);
    const { currentRole, experience, careerGoals } = userProfile;

    return {
      overview: {
        currentLevel: recommendations.aiReadinessLevel,
        recommendedPath: `${currentRole} AI Integration Path`,
        estimatedTimeToCompletion: this.calculateTotalTime(recommendations.learningPlan),
        priorityFocus: this.getPriorityFocus(currentRole, recommendations.aiReadinessLevel)
      },
      phases: {
        foundation: {
          duration: '1-3 months',
          skills: recommendations.recommendedSkills.filter(s => s.priority === 'Critical').slice(0, 2),
          goals: 'Establish AI fundamentals and immediate productivity gains'
        },
        application: {
          duration: '3-8 months',
          skills: recommendations.recommendedSkills.filter(s => ['High', 'Medium'].includes(s.priority)),
          goals: 'Apply AI skills to current role and build practical experience'
        },
        mastery: {
          duration: '8-18 months',
          skills: recommendations.recommendedSkills.filter(s => s.difficulty === 'Advanced'),
          goals: 'Achieve AI expertise and leadership in your field'
        }
      },
      quickWins: recommendations.quickWins,
      integrationStrategy: recommendations.integrationStrategy,
      longTermVision: recommendations.longTermGoals,
      resources: this.compileResources(recommendations.recommendedSkills),
      assessmentPlan: this.createAssessmentPlan(recommendations.learningPlan)
    };
  }

  /**
   * Calculate total time for learning plan
   */
  calculateTotalTime(learningPlan) {
    const totalWeeks = Math.max(...learningPlan.map(plan => 
      plan.startWeek + plan.estimatedWeeks
    ));
    return `${Math.ceil(totalWeeks / 4)} months`;
  }

  /**
   * Get priority focus area
   */
  getPriorityFocus(role, readinessLevel) {
    if (readinessLevel === 'Novice') {
      return 'Building foundational AI literacy and practical tool usage';
    } else if (readinessLevel === 'Beginner') {
      return 'Developing practical AI skills for immediate job enhancement';
    } else if (readinessLevel === 'Intermediate') {
      return 'Advancing to AI specialization and team leadership';
    } else {
      return 'Pioneering AI innovation and organizational transformation';
    }
  }

  /**
   * Compile all learning resources
   */
  compileResources(skills) {
    const allResources = skills.flatMap(skill => skill.resources);
    const uniqueResources = [...new Set(allResources)];
    
    return {
      courses: uniqueResources.filter(r => r.includes('Coursera') || r.includes('edX') || r.includes('Udemy')),
      documentation: uniqueResources.filter(r => r.includes('documentation') || r.includes('docs')),
      tutorials: uniqueResources.filter(r => r.includes('tutorial') || r.includes('guide')),
      books: uniqueResources.filter(r => r.includes('book') || r.includes('Book')),
      other: uniqueResources.filter(r => 
        !r.includes('Coursera') && !r.includes('edX') && !r.includes('documentation') && 
        !r.includes('tutorial') && !r.includes('book')
      )
    };
  }

  /**
   * Create assessment plan for tracking progress
   */
  createAssessmentPlan(learningPlan) {
    return learningPlan.map(plan => ({
      skill: plan.skill,
      assessmentWeek: plan.startWeek + Math.floor(plan.estimatedWeeks / 2),
      assessmentType: this.getAssessmentType(plan.category),
      criteria: this.getAssessmentCriteria(plan.skill, plan.category)
    }));
  }

  /**
   * Get appropriate assessment type for skill category
   */
  getAssessmentType(category) {
    const assessmentTypes = {
      'Programming': 'Coding project',
      'ML': 'Model building exercise',
      'Analytics': 'Data analysis project',
      'Integration': 'API integration project',
      'Ethics': 'Case study analysis',
      'Productivity': 'Workflow optimization demo'
    };
    
    return assessmentTypes[category] || 'Practical project';
  }

  /**
   * Get assessment criteria for specific skills
   */
  getAssessmentCriteria(skillName, category) {
    const criteria = {
      'Python for AI': [
        'Write clean, functional Python code',
        'Use relevant AI libraries (pandas, numpy, scikit-learn)',
        'Implement basic data manipulation and analysis',
        'Debug and optimize Python scripts'
      ],
      'Machine Learning Fundamentals': [
        'Select appropriate ML algorithms for problems',
        'Preprocess and prepare data for ML models',
        'Train, validate, and evaluate models',
        'Interpret model results and performance metrics'
      ],
      'Prompt Engineering': [
        'Craft effective prompts for various tasks',
        'Optimize prompts for specific outcomes',
        'Understand prompt limitations and biases',
        'Apply prompt engineering to real work scenarios'
      ]
    };
    
    return criteria[skillName] || [
      'Understand core concepts and terminology',
      'Apply knowledge to practical scenarios',
      'Demonstrate hands-on implementation',
      'Explain benefits and limitations'
    ];
  }
}

module.exports = AISkillsService;