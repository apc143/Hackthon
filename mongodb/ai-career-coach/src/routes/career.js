const express = require('express');
const router = express.Router();

// Career analysis endpoints
router.post('/analyze', async (req, res) => {
  try {
    const { careerAnalysis } = req.services;
    const userProfile = req.body;

    // Validate required fields
    const requiredFields = ['currentRole', 'experience', 'skills'];
    const missingFields = requiredFields.filter(field => !userProfile[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        error: 'Missing required fields',
        missingFields: missingFields,
        example: {
          currentRole: 'Software Developer',
          experience: 3,
          skills: ['JavaScript', 'React', 'Node.js'],
          location: 'New York, NY',
          careerGoals: 'Become a Senior Developer'
        }
      });
    }

    const analysis = await careerAnalysis.analyzeCareerProgression(userProfile);

    res.json({
      success: true,
      userProfile: userProfile,
      analysis: analysis,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Career analysis error:', error);
    res.status(500).json({
      error: 'Failed to analyze career progression',
      message: error.message
    });
  }
});

// Skills gap analysis
router.post('/skills-gap', async (req, res) => {
  try {
    const { careerAnalysis, ollama } = req.services;
    const { currentSkills, targetRole, userProfile } = req.body;

    if (!currentSkills || !targetRole) {
      return res.status(400).json({
        error: 'Current skills and target role are required',
        example: {
          currentSkills: ['JavaScript', 'React'],
          targetRole: 'Full Stack Developer',
          userProfile: {
            currentRole: 'Frontend Developer',
            experience: 2
          }
        }
      });
    }

    // Get market data for context
    const marketTrends = await careerAnalysis.getMarketTrends(targetRole);
    
    // Use AI to analyze skills gap
    const skillsGapAnalysis = await ollama.analyzeSkillsGap(
      currentSkills, 
      targetRole, 
      marketTrends
    );

    // Get structured recommendations
    const skillRecommendations = await careerAnalysis.getSkillRecommendations(
      targetRole, 
      currentSkills
    );

    res.json({
      success: true,
      skillsGap: {
        currentSkills: currentSkills,
        targetRole: targetRole,
        aiAnalysis: skillsGapAnalysis,
        structuredRecommendations: skillRecommendations,
        marketContext: marketTrends
      }
    });

  } catch (error) {
    console.error('Skills gap analysis error:', error);
    res.status(500).json({
      error: 'Failed to analyze skills gap',
      message: error.message
    });
  }
});

// Career paths recommendations
router.get('/paths', async (req, res) => {
  try {
    const { careerAnalysis } = req.services;
    const { role, experience } = req.query;

    if (!role) {
      return res.status(400).json({
        error: 'Role parameter is required',
        example: '/api/career/paths?role=Software Developer&experience=3'
      });
    }

    const experienceLevel = parseInt(experience) || 2;
    const careerPaths = await careerAnalysis.identifyCareerPaths(role, experienceLevel);

    res.json({
      success: true,
      currentRole: role,
      experienceLevel: experienceLevel,
      careerPaths: careerPaths
    });

  } catch (error) {
    console.error('Career paths error:', error);
    res.status(500).json({
      error: 'Failed to get career paths',
      message: error.message
    });
  }
});

// User profile management
router.post('/profile', async (req, res) => {
  try {
    const userProfile = req.body;
    
    // Validate profile data
    const requiredFields = ['currentRole', 'experience'];
    const missingFields = requiredFields.filter(field => !userProfile[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        error: 'Missing required profile fields',
        missingFields: missingFields
      });
    }

    // Enhance profile with analysis
    const { careerAnalysis, aiSkills } = req.services;
    
    // Get basic career analysis
    const analysis = await careerAnalysis.analyzeCareerProgression(userProfile);
    
    // Get AI skills recommendations
    const aiSkillsRecommendations = aiSkills.getPersonalizedRecommendations(userProfile);

    res.json({
      success: true,
      profile: userProfile,
      analysis: {
        career: analysis,
        aiSkills: aiSkillsRecommendations
      },
      recommendations: {
        immediateActions: [
          'Complete AI skills assessment',
          'Identify top 3 skills to develop',
          'Start with quick wins for immediate productivity'
        ],
        nextSteps: [
          'Create learning plan based on recommendations',
          'Set up regular progress check-ins',
          'Begin first recommended course or tutorial'
        ]
      }
    });

  } catch (error) {
    console.error('Profile analysis error:', error);
    res.status(500).json({
      error: 'Failed to analyze profile',
      message: error.message
    });
  }
});

// Salary analysis
router.post('/salary-analysis', async (req, res) => {
  try {
    const { careerAnalysis } = req.services;
    const { currentRole, experience, location, targetRole } = req.body;

    if (!currentRole || experience === undefined) {
      return res.status(400).json({
        error: 'Current role and experience are required',
        example: {
          currentRole: 'Software Developer',
          experience: 3,
          location: 'San Francisco, CA',
          targetRole: 'Senior Software Developer'
        }
      });
    }

    // Analyze current role salary
    const currentSalaryAnalysis = await careerAnalysis.analyzeSalaryProgression(
      currentRole, 
      experience, 
      location
    );

    // Analyze target role salary if provided
    let targetSalaryAnalysis = null;
    if (targetRole) {
      targetSalaryAnalysis = await careerAnalysis.analyzeSalaryProgression(
        targetRole, 
        experience + 1, // Assume 1 year progression
        location
      );
    }

    res.json({
      success: true,
      salaryAnalysis: {
        current: {
          role: currentRole,
          experience: experience,
          location: location || 'Global',
          ...currentSalaryAnalysis
        },
        target: targetRole ? {
          role: targetRole,
          experience: experience + 1,
          location: location || 'Global',
          ...targetSalaryAnalysis
        } : null,
        insights: {
          potentialIncrease: targetSalaryAnalysis ? 
            targetSalaryAnalysis.avgSalary - currentSalaryAnalysis.avgSalary : null,
          recommendations: [
            'Focus on high-demand skills to increase market value',
            'Consider location factors in salary negotiations',
            'Track industry salary trends for your role',
            'Build portfolio to demonstrate value creation'
          ]
        }
      }
    });

  } catch (error) {
    console.error('Salary analysis error:', error);
    res.status(500).json({
      error: 'Failed to analyze salary data',
      message: error.message
    });
  }
});

// Market trends for specific role
router.get('/market-trends', async (req, res) => {
  try {
    const { careerAnalysis } = req.services;
    const { role } = req.query;

    if (!role) {
      return res.status(400).json({
        error: 'Role parameter is required',
        example: '/api/career/market-trends?role=Software Developer'
      });
    }

    const marketTrends = await careerAnalysis.getMarketTrends(role);

    res.json({
      success: true,
      role: role,
      marketTrends: marketTrends,
      lastUpdated: new Date().toISOString()
    });

  } catch (error) {
    console.error('Market trends error:', error);
    res.status(500).json({
      error: 'Failed to get market trends',
      message: error.message
    });
  }
});

// Learning plan generation
router.post('/learning-plan', async (req, res) => {
  try {
    const { ollama } = req.services;
    const { userProfile, timeframe } = req.body;

    if (!userProfile || !userProfile.currentRole) {
      return res.status(400).json({
        error: 'User profile with current role is required',
        example: {
          userProfile: {
            currentRole: 'Software Developer',
            skills: ['JavaScript', 'React'],
            experience: 2,
            goals: 'Become a Senior Developer'
          },
          timeframe: '6 months'
        }
      });
    }

    const learningPlan = await ollama.generateLearningPath(
      userProfile, 
      timeframe || '6 months'
    );

    res.json({
      success: true,
      userProfile: userProfile,
      timeframe: timeframe || '6 months',
      learningPlan: learningPlan
    });

  } catch (error) {
    console.error('Learning plan error:', error);
    res.status(500).json({
      error: 'Failed to generate learning plan',
      message: error.message
    });
  }
});

module.exports = router;