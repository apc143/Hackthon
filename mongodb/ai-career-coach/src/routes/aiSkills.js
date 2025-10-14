const express = require('express');
const router = express.Router();

// Get personalized AI skills recommendations
router.post('/recommendations', async (req, res) => {
  try {
    const { aiSkills } = req.services;
    const userProfile = req.body;

    // Validate required fields
    const requiredFields = ['currentRole', 'currentSkills'];
    const missingFields = requiredFields.filter(field => !userProfile[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        error: 'Missing required fields',
        missingFields: missingFields,
        example: {
          currentRole: 'Software Developer',
          currentSkills: ['JavaScript', 'React', 'Node.js'],
          experience: 3,
          careerGoals: 'Become AI-enhanced developer',
          timeAvailable: '3-5 hours/week'
        }
      });
    }

    const recommendations = aiSkills.getPersonalizedRecommendations(userProfile);

    res.json({
      success: true,
      userProfile: userProfile,
      recommendations: recommendations,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('AI skills recommendations error:', error);
    res.status(500).json({
      error: 'Failed to get AI skills recommendations',
      message: error.message
    });
  }
});

// Generate comprehensive AI skills roadmap
router.post('/roadmap', async (req, res) => {
  try {
    const { aiSkills } = req.services;
    const userProfile = req.body;

    if (!userProfile.currentRole || !userProfile.currentSkills) {
      return res.status(400).json({
        error: 'Current role and skills are required for roadmap generation',
        example: {
          currentRole: 'Product Manager',
          currentSkills: ['Project Management', 'Analytics'],
          experience: 4,
          careerGoals: 'Lead AI product development',
          timeAvailable: '6-10 hours/week'
        }
      });
    }

    const roadmap = aiSkills.generateAISkillsRoadmap(userProfile);

    res.json({
      success: true,
      userProfile: userProfile,
      roadmap: roadmap,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('AI skills roadmap error:', error);
    res.status(500).json({
      error: 'Failed to generate AI skills roadmap',
      message: error.message
    });
  }
});

// Assess current AI readiness
router.post('/assessment', async (req, res) => {
  try {
    const { aiSkills } = req.services;
    const { currentSkills, role } = req.body;

    if (!currentSkills) {
      return res.status(400).json({
        error: 'Current skills are required for assessment',
        example: {
          currentSkills: ['Python', 'SQL', 'Excel'],
          role: 'Data Analyst'
        }
      });
    }

    const readinessLevel = aiSkills.assessAIReadiness(currentSkills);
    const quickWins = aiSkills.getQuickWins(role || 'Software Developer');
    const longTermGoals = aiSkills.getLongTermGoals(role || 'Software Developer', '');

    res.json({
      success: true,
      assessment: {
        currentSkills: currentSkills,
        aiReadinessLevel: readinessLevel,
        quickWins: quickWins,
        longTermGoals: longTermGoals,
        recommendations: {
          immediate: readinessLevel === 'Novice' ? 
            'Start with AI productivity tools like ChatGPT and GitHub Copilot' :
            'Focus on practical AI skills application in current role',
          shortTerm: 'Develop foundational AI skills through structured learning',
          longTerm: 'Build AI expertise and leadership in your field'
        }
      }
    });

  } catch (error) {
    console.error('AI assessment error:', error);
    res.status(500).json({
      error: 'Failed to assess AI readiness',
      message: error.message
    });
  }
});

// Get quick AI wins for immediate implementation
router.get('/quick-wins', async (req, res) => {
  try {
    const { aiSkills } = req.services;
    const { role } = req.query;

    const currentRole = role || 'Software Developer';
    const quickWins = aiSkills.getQuickWins(currentRole);

    // Get tools and immediate actions
    const immediateActions = {
      'Software Developer': [
        {
          tool: 'GitHub Copilot',
          action: 'Install and configure for code assistance',
          timeToImplement: '30 minutes',
          expectedImpact: '30-50% faster coding'
        },
        {
          tool: 'ChatGPT',
          action: 'Use for debugging and code explanation',
          timeToImplement: '15 minutes',
          expectedImpact: 'Faster problem resolution'
        }
      ],
      'Product Manager': [
        {
          tool: 'ChatGPT',
          action: 'Automate user story creation',
          timeToImplement: '1 hour',
          expectedImpact: '40% faster requirement gathering'
        },
        {
          tool: 'AI Analytics',
          action: 'Implement user behavior analysis',
          timeToImplement: '2 hours',
          expectedImpact: 'Better product decisions'
        }
      ],
      'Designer': [
        {
          tool: 'Midjourney/DALL-E',
          action: 'Generate design concepts quickly',
          timeToImplement: '45 minutes',
          expectedImpact: '60% faster ideation'
        },
        {
          tool: 'Figma AI plugins',
          action: 'Automate design variations',
          timeToImplement: '30 minutes',
          expectedImpact: 'More design options'
        }
      ],
      'Marketing Professional': [
        {
          tool: 'ChatGPT/Jasper',
          action: 'Automate content creation',
          timeToImplement: '1 hour',
          expectedImpact: '70% faster content production'
        },
        {
          tool: 'AI Analytics',
          action: 'Implement predictive customer insights',
          timeToImplement: '3 hours',
          expectedImpact: 'Better targeting and ROI'
        }
      ]
    };

    res.json({
      success: true,
      role: currentRole,
      quickWins: quickWins,
      detailedActions: immediateActions[currentRole] || immediateActions['Software Developer'],
      gettingStarted: {
        week1: 'Choose one AI tool and integrate it into daily workflow',
        week2: 'Measure productivity improvements and expand usage',
        week3: 'Share learnings with team and identify next tool',
        week4: 'Plan broader AI skills development strategy'
      }
    });

  } catch (error) {
    console.error('Quick wins error:', error);
    res.status(500).json({
      error: 'Failed to get quick wins',
      message: error.message
    });
  }
});

// Get AI skills learning resources
router.get('/resources', async (req, res) => {
  try {
    const { category, level, role } = req.query;

    // Define comprehensive learning resources
    const resources = {
      foundational: {
        beginner: [
          {
            name: 'Introduction to AI for Everyone',
            provider: 'Coursera (Andrew Ng)',
            duration: '4 weeks',
            cost: 'Free with audit',
            type: 'Course',
            focus: 'AI concepts and applications'
          },
          {
            name: 'Python for Everybody',
            provider: 'University of Michigan (Coursera)',
            duration: '8 weeks',
            cost: 'Free with audit',
            type: 'Course',
            focus: 'Programming foundations'
          }
        ],
        intermediate: [
          {
            name: 'Machine Learning Course',
            provider: 'Stanford (Coursera)',
            duration: '11 weeks',
            cost: '$79/month',
            type: 'Course',
            focus: 'ML algorithms and implementation'
          },
          {
            name: 'Fast.ai Practical Deep Learning',
            provider: 'Fast.ai',
            duration: '7 weeks',
            cost: 'Free',
            type: 'Course',
            focus: 'Practical AI applications'
          }
        ]
      },
      practical: {
        tools: [
          {
            name: 'OpenAI API Documentation',
            provider: 'OpenAI',
            duration: 'Self-paced',
            cost: 'Free',
            type: 'Documentation',
            focus: 'API integration'
          },
          {
            name: 'LangChain Tutorial',
            provider: 'LangChain',
            duration: '2-3 days',
            cost: 'Free',
            type: 'Tutorial',
            focus: 'LLM application development'
          }
        ],
        projects: [
          {
            name: 'Build a Chatbot',
            provider: 'Various tutorials',
            duration: '1-2 weeks',
            cost: 'Free',
            type: 'Project',
            focus: 'Hands-on AI application'
          },
          {
            name: 'AI-Powered Web App',
            provider: 'GitHub tutorials',
            duration: '2-4 weeks',
            cost: 'Free',
            type: 'Project',
            focus: 'Full-stack AI integration'
          }
        ]
      },
      specialized: {
        'Software Developer': [
          {
            name: 'GitHub Copilot Fundamentals',
            provider: 'GitHub',
            duration: '2 hours',
            cost: 'Free',
            type: 'Tutorial',
            focus: 'Code assistance'
          },
          {
            name: 'MLOps for Developers',
            provider: 'Udemy',
            duration: '8 weeks',
            cost: '$89.99',
            type: 'Course',
            focus: 'ML in production'
          }
        ],
        'Product Manager': [
          {
            name: 'AI Product Management',
            provider: 'AI Product Institute',
            duration: '6 weeks',
            cost: '$599',
            type: 'Course',
            focus: 'AI product strategy'
          },
          {
            name: 'Data-Driven Product Management',
            provider: 'Google (Coursera)',
            duration: '4 weeks',
            cost: '$49/month',
            type: 'Course',
            focus: 'Analytics and AI insights'
          }
        ]
      }
    };

    // Filter resources based on query parameters
    let filteredResources = resources;
    
    if (category) {
      filteredResources = { [category]: resources[category] || {} };
    }
    
    if (level && filteredResources.foundational) {
      filteredResources.foundational = { [level]: filteredResources.foundational[level] || [] };
    }
    
    if (role && filteredResources.specialized) {
      filteredResources.specialized = { [role]: filteredResources.specialized[role] || [] };
    }

    res.json({
      success: true,
      filters: { category, level, role },
      resources: filteredResources,
      recommendations: {
        beginners: 'Start with foundational courses before moving to specialized content',
        timeCommitment: 'Dedicate at least 3-5 hours per week for effective learning',
        practice: 'Always combine theory with hands-on projects',
        community: 'Join AI communities and forums for peer learning'
      }
    });

  } catch (error) {
    console.error('Resources error:', error);
    res.status(500).json({
      error: 'Failed to get learning resources',
      message: error.message
    });
  }
});

// Progress tracking endpoint
router.post('/progress', async (req, res) => {
  try {
    const { skillsCompleted, currentlyLearning, timeSpent, challenges } = req.body;

    // Calculate progress metrics
    const progressMetrics = {
      skillsCompleted: skillsCompleted || [],
      currentlyLearning: currentlyLearning || [],
      totalTimeSpent: timeSpent || 0,
      challenges: challenges || [],
      recommendations: [],
      nextSteps: []
    };

    // Generate recommendations based on progress
    if (progressMetrics.skillsCompleted.length === 0) {
      progressMetrics.recommendations.push('Start with foundational AI skills like Python or prompt engineering');
    } else if (progressMetrics.skillsCompleted.length < 3) {
      progressMetrics.recommendations.push('Focus on completing your current learning goals before adding new skills');
    } else {
      progressMetrics.recommendations.push('Consider advancing to more specialized AI skills');
    }

    // Address challenges
    if (challenges && challenges.length > 0) {
      const commonSolutions = {
        'time': 'Consider micro-learning sessions (15-30 minutes daily)',
        'complexity': 'Break down complex topics into smaller, manageable parts',
        'motivation': 'Join study groups or find an accountability partner',
        'application': 'Focus on practical projects that relate to your current role'
      };

      challenges.forEach(challenge => {
        const challengeKey = challenge.toLowerCase();
        Object.keys(commonSolutions).forEach(key => {
          if (challengeKey.includes(key)) {
            progressMetrics.recommendations.push(commonSolutions[key]);
          }
        });
      });
    }

    // Generate next steps
    progressMetrics.nextSteps = [
      'Review completed skills and identify practical applications',
      'Set specific goals for next learning period',
      'Plan a project to demonstrate new skills',
      'Schedule regular progress check-ins'
    ];

    res.json({
      success: true,
      progress: progressMetrics,
      encouragement: progressMetrics.skillsCompleted.length > 0 ? 
        `Great progress! You've completed ${progressMetrics.skillsCompleted.length} AI skills.` :
        'Every expert was once a beginner. Start your AI journey today!',
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Progress tracking error:', error);
    res.status(500).json({
      error: 'Failed to track progress',
      message: error.message
    });
  }
});

module.exports = router;