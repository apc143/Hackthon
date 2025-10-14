const express = require('express');
const router = express.Router();

// AI-powered career advice chat
router.post('/career-advice', async (req, res) => {
  try {
    const { ollama } = req.services;
    const { message, userProfile, conversationHistory } = req.body;

    if (!message) {
      return res.status(400).json({
        error: 'Message is required',
        example: {
          message: 'I want to transition from frontend to full-stack development',
          userProfile: {
            currentRole: 'Frontend Developer',
            experience: 2,
            skills: ['React', 'JavaScript', 'CSS']
          }
        }
      });
    }

    // Build context from user profile and conversation history
    const context = {
      currentRole: userProfile?.currentRole || 'Professional',
      experience: userProfile?.experience || 'Not specified',
      skills: userProfile?.skills || [],
      careerGoals: userProfile?.careerGoals || 'Career advancement',
      conversationHistory: conversationHistory || []
    };

    // Generate AI response
    const response = await ollama.generateCareerAdvice(message, context);

    // Track conversation for context
    const updatedHistory = [
      ...(conversationHistory || []),
      {
        role: 'user',
        message: message,
        timestamp: new Date().toISOString()
      },
      {
        role: 'assistant',
        message: response,
        timestamp: new Date().toISOString()
      }
    ].slice(-10); // Keep last 10 messages for context

    res.json({
      success: true,
      response: response,
      conversationHistory: updatedHistory,
      suggestions: [
        'Tell me more about specific skills I should learn',
        'What are the market trends for this role?',
        'How long would this transition typically take?',
        'What projects should I build to demonstrate these skills?'
      ]
    });

  } catch (error) {
    console.error('Career advice chat error:', error);
    res.status(500).json({
      error: 'Failed to generate career advice',
      message: error.message,
      fallback: 'Please try rephrasing your question or check if Ollama is running.'
    });
  }
});

// AI skills-focused guidance
router.post('/skills-guidance', async (req, res) => {
  try {
    const { ollama } = req.services;
    const { question, currentRole, currentSkills, targetSkills } = req.body;

    if (!question) {
      return res.status(400).json({
        error: 'Question is required',
        example: {
          question: 'How should I learn machine learning as a web developer?',
          currentRole: 'Web Developer',
          currentSkills: ['JavaScript', 'React', 'Node.js'],
          targetSkills: ['Python', 'Machine Learning', 'TensorFlow']
        }
      });
    }

    // Use AI skills service for recommendations if skills are provided
    if (currentRole && currentSkills) {
      const { aiSkills } = req.services;
      const skillsRecommendations = aiSkills.getPersonalizedRecommendations({
        currentRole,
        currentSkills,
        careerGoals: `Learn ${targetSkills?.join(', ') || 'AI skills'}`
      });

      // Generate contextual AI response
      const aiResponse = await ollama.recommendAISkills(
        currentRole,
        currentSkills,
        2 // Default experience
      );

      res.json({
        success: true,
        question: question,
        aiResponse: aiResponse,
        structuredRecommendations: skillsRecommendations,
        learningPath: {
          immediate: skillsRecommendations.quickWins?.slice(0, 3) || [],
          shortTerm: skillsRecommendations.recommendedSkills?.slice(0, 3) || [],
          longTerm: skillsRecommendations.longTermGoals?.slice(0, 3) || []
        }
      });
    } else {
      // General AI guidance without structured recommendations
      const context = {
        currentRole: currentRole || 'Professional',
        skills: currentSkills || [],
        careerGoals: `Learn AI skills: ${targetSkills?.join(', ') || 'general AI skills'}`
      };

      const aiResponse = await ollama.generateCareerAdvice(question, context);

      res.json({
        success: true,
        question: question,
        aiResponse: aiResponse,
        suggestions: [
          'What specific AI tools should I start with?',
          'How much time should I dedicate to learning AI?',
          'What are the best resources for my learning style?',
          'How can I apply AI to my current role immediately?'
        ]
      });
    }

  } catch (error) {
    console.error('Skills guidance error:', error);
    res.status(500).json({
      error: 'Failed to provide skills guidance',
      message: error.message
    });
  }
});

// General conversation endpoint
router.post('/conversation', async (req, res) => {
  try {
    const { ollama } = req.services;
    const { message, context, conversationType } = req.body;

    if (!message) {
      return res.status(400).json({
        error: 'Message is required',
        example: {
          message: 'What are the emerging trends in AI?',
          context: { topic: 'market-trends' },
          conversationType: 'general'
        }
      });
    }

    // Determine conversation context based on type
    let promptContext = {};
    
    switch (conversationType) {
      case 'market-trends':
        promptContext = {
          careerGoals: 'Understanding market trends and opportunities'
        };
        break;
      case 'salary-negotiation':
        promptContext = {
          careerGoals: 'Salary negotiation and career advancement'
        };
        break;
      case 'interview-prep':
        promptContext = {
          careerGoals: 'Interview preparation and success'
        };
        break;
      case 'networking':
        promptContext = {
          careerGoals: 'Professional networking and relationship building'
        };
        break;
      default:
        promptContext = {
          careerGoals: 'General career guidance and development'
        };
    }

    // Add any additional context provided
    if (context) {
      promptContext = { ...promptContext, ...context };
    }

    const response = await ollama.generateCareerAdvice(message, promptContext);

    // Generate conversation-specific follow-up suggestions
    const followUpSuggestions = this.getFollowUpSuggestions(conversationType);

    res.json({
      success: true,
      message: message,
      response: response,
      conversationType: conversationType || 'general',
      followUpSuggestions: followUpSuggestions
    });

  } catch (error) {
    console.error('Conversation error:', error);
    res.status(500).json({
      error: 'Failed to process conversation',
      message: error.message
    });
  }
});

// Interview preparation assistance
router.post('/interview-prep', async (req, res) => {
  try {
    const { ollama } = req.services;
    const { targetRole, interviewType, currentSkills, companyInfo } = req.body;

    if (!targetRole) {
      return res.status(400).json({
        error: 'Target role is required',
        example: {
          targetRole: 'Senior Software Engineer',
          interviewType: 'technical',
          currentSkills: ['JavaScript', 'React', 'Node.js'],
          companyInfo: 'Tech startup, 50 employees, AI focus'
        }
      });
    }

    const prompt = `Help me prepare for a ${interviewType || 'technical'} interview for a ${targetRole} position.
    
    My current skills: ${currentSkills?.join(', ') || 'Not specified'}
    Company info: ${companyInfo || 'Not specified'}
    
    Please provide:
    1. Common interview questions for this role
    2. Technical skills I should brush up on
    3. Projects or examples I should prepare
    4. Questions I should ask the interviewer
    5. Tips for demonstrating AI knowledge and adaptability`;

    const context = {
      currentRole: `Candidate for ${targetRole}`,
      skills: currentSkills || [],
      careerGoals: `Interview success for ${targetRole} position`
    };

    const interviewAdvice = await ollama.generateCareerAdvice(prompt, context);

    res.json({
      success: true,
      targetRole: targetRole,
      interviewType: interviewType || 'technical',
      advice: interviewAdvice,
      practiceQuestions: this.getCommonInterviewQuestions(targetRole, interviewType),
      preparationChecklist: [
        'Research the company and its AI initiatives',
        'Prepare STAR method examples for behavioral questions',
        'Practice coding problems or case studies',
        'Prepare thoughtful questions about the role and team',
        'Review your portfolio and be ready to discuss projects',
        'Practice explaining complex concepts simply'
      ]
    });

  } catch (error) {
    console.error('Interview prep error:', error);
    res.status(500).json({
      error: 'Failed to provide interview preparation',
      message: error.message
    });
  }
});

// Salary negotiation guidance
router.post('/salary-negotiation', async (req, res) => {
  try {
    const { ollama } = req.services;
    const { currentSalary, targetSalary, role, experience, location, achievements } = req.body;

    const prompt = `Help me negotiate a salary for a ${role || 'professional'} role.
    
    Current salary: ${currentSalary || 'Not disclosed'}
    Target salary: ${targetSalary || 'Market rate'}
    Experience: ${experience || 'Not specified'} years
    Location: ${location || 'Not specified'}
    Key achievements: ${achievements?.join(', ') || 'Not specified'}
    
    Please provide:
    1. Negotiation strategy and talking points
    2. How to justify the salary request
    3. Market research recommendations
    4. What to do if they counter-offer
    5. Non-salary benefits to consider
    6. How to leverage AI skills in salary discussions`;

    const context = {
      currentRole: role || 'Professional',
      careerGoals: 'Successful salary negotiation and career advancement'
    };

    const negotiationAdvice = await ollama.generateCareerAdvice(prompt, context);

    res.json({
      success: true,
      negotiationAdvice: negotiationAdvice,
      preparationSteps: [
        'Research market salary data for your role and location',
        'Document your achievements and value contributions',
        'Practice your negotiation conversation',
        'Prepare for different scenarios (acceptance, counter-offer, rejection)',
        'Know your minimum acceptable offer',
        'Consider the total compensation package, not just salary'
      ],
      negotiationTips: [
        'Express enthusiasm for the role first',
        'Use market data to support your request',
        'Focus on value you bring to the organization',
        'Be prepared to negotiate other benefits if salary is fixed',
        'Ask for time to consider any counter-offers',
        'Maintain a positive, collaborative tone throughout'
      ]
    });

  } catch (error) {
    console.error('Salary negotiation error:', error);
    res.status(500).json({
      error: 'Failed to provide salary negotiation guidance',
      message: error.message
    });
  }
});

// Helper method for follow-up suggestions
function getFollowUpSuggestions(conversationType) {
  const suggestions = {
    'market-trends': [
      'What skills are becoming obsolete in my field?',
      'Which companies are leading in AI adoption?',
      'How is remote work affecting salary ranges?'
    ],
    'salary-negotiation': [
      'How do I research market salary data?',
      'What if they say the budget is fixed?',
      'How often should I negotiate salary increases?'
    ],
    'interview-prep': [
      'How do I prepare for technical coding interviews?',
      'What questions should I ask about company culture?',
      'How do I explain career gaps or transitions?'
    ],
    'networking': [
      'How do I reach out to people on LinkedIn?',
      'What should I do after meeting someone at a networking event?',
      'How do I maintain professional relationships?'
    ],
    'general': [
      'What skills should I prioritize learning next?',
      'How do I create a compelling personal brand?',
      'What are the best ways to stay updated with industry trends?'
    ]
  };

  return suggestions[conversationType] || suggestions['general'];
}

// Helper method for common interview questions
function getCommonInterviewQuestions(role, interviewType) {
  const questions = {
    technical: [
      'Walk me through how you would solve this problem',
      'Explain a complex project you worked on',
      'How do you stay updated with new technologies?',
      'Describe a time you had to learn a new technology quickly'
    ],
    behavioral: [
      'Tell me about a time you faced a significant challenge',
      'Describe a situation where you had to work with a difficult team member',
      'How do you prioritize when you have multiple competing deadlines?',
      'Give an example of when you took initiative on a project'
    ],
    situational: [
      'How would you handle conflicting requirements from stakeholders?',
      'What would you do if you discovered a critical bug right before a release?',
      'How would you approach learning a completely new domain?',
      'How would you handle a project that\'s behind schedule?'
    ]
  };

  return questions[interviewType] || questions.technical;
}

module.exports = router;