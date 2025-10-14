const { OpenAI } = require('openai');
const fs = require('fs').promises;
const path = require('path');

class OllamaService {
  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || 'AIzaSyBVYUEWk_vs11laNUyILNn28V1x4MtAhKw',
      baseURL: process.env.OPENAI_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta/openai/'
    });
    this.model = process.env.OPENAI_MODEL || 'gemini-2.0-flash-exp';
    this.isInitialized = false;
    this.marketData = {};
    this.trainingData = [];
  }

  /**
   * Initialize service with training data from exports
   */
  async initialize() {
    if (this.isInitialized) return;
    
    try {
      console.log('Loading training data from exports...');
      this.trainingData = await this.loadTrainingData();
      this.marketData = await this.loadMarketData();
      this.isInitialized = true;
      console.log('✅ OllamaService initialized with training data');
    } catch (error) {
      console.warn('⚠️ Could not load training data, continuing without:', error.message);
      this.isInitialized = true;
    }
  }

  /**
   * Check if OpenAI service is running and accessible
   */
  async isOllamaRunning() {
    try {
      // Test with a simple request
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'user', content: 'Hello' }
        ],
        max_tokens: 10
      });
      return response && response.choices && response.choices.length > 0;
    } catch (error) {
      console.error('OpenAI API is not accessible:', error.message);
      return false;
    }
  }

  /**
   * Get list of available models (simulated for OpenAI API)
   */
  async getAvailableModels() {
    try {
      // Return the configured model since we're using a specific API
      return [
        {
          name: this.model,
          model: this.model,
          size: 'N/A',
          modified_at: new Date().toISOString()
        }
      ];
    } catch (error) {
      console.error('Error fetching models:', error.message);
      return [];
    }
  }

  /**
   * Generate career coaching response using OpenAI-compatible API
   */
  async generateCareerAdvice(prompt, context = {}) {
    try {
      // Initialize with training data if not already done
      await this.initialize();

      const systemPrompt = this.buildSystemPrompt(context);
      
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        max_tokens: 400,
        temperature: 0.7
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Error generating career advice:', error.message);
      throw new Error('AI service temporarily unavailable');
    }
  }

  /**
   * Generate response using default model as fallback (same as main method now)
   */
  async generateWithDefaultModel(prompt, context = {}) {
    return this.generateCareerAdvice(prompt, context);
  }

  /**
   * Build system prompt for career coaching
   */
  buildSystemPrompt(context) {
    const { 
      currentRole, 
      experience, 
      skills, 
      marketTrends, 
      aiSkills,
      careerGoals 
    } = context;

    // Add market insights from loaded data
    let marketInsights = '';
    if (this.marketData.skills && this.marketData.skills.length > 0) {
      const topSkills = this.marketData.skills.slice(0, 5).map(s => s.name || s.skill_name).join(', ');
      marketInsights += `\nTop Market Skills: ${topSkills}`;
    }
    
    if (this.marketData.marketTrends && this.marketData.marketTrends.length > 0) {
      const trends = this.marketData.marketTrends.slice(0, 3).map(t => t.trend || t.name).join(', ');
      marketInsights += `\nCurrent Trends: ${trends}`;
    }

    return `You are a concise AI Career Coach with access to current market data. Provide SHORT, actionable advice.

CONTEXT:
- Role: ${currentRole || 'Not specified'}
- Experience: ${experience || 'Not specified'} years
- Skills: ${skills ? skills.join(', ') : 'Not specified'}
- Goals: ${careerGoals || 'Not specified'}${marketInsights}

INSTRUCTIONS:
1. Keep responses under 200 words
2. Use 3-5 bullet points maximum
3. Be specific and actionable
4. Focus on immediate next steps
5. Include 1-2 key skills to learn
6. Mention realistic timeframes (weeks/months)
7. Reference market data when relevant

Format: Use **bold headers** and bullet points for clarity.`;
  }

  /**
   * Create fine-tuned model from training data (Not applicable for external API)
   */
  async createCustomModel(trainingDataPath, modelName = this.model) {
    console.log('Fine-tuning not available with external API. Using base model configuration.');
    return {
      success: false,
      message: 'Fine-tuning not available with external OpenAI-compatible API'
    };
  }

  /**
   * Analyze skills gap for career transition
   */
  async analyzeSkillsGap(currentSkills, targetRole, userProfile) {
    try {
      const prompt = `Skills gap analysis for ${userProfile.currentRole} → ${targetRole}:
      
      Current Skills: ${currentSkills.join(', ')}
      Experience: ${userProfile.experience} years
      
      List 3-5 key skills needed with priority (High/Medium) and learning time.`;

      const systemPrompt = `Provide concise skills gap analysis. Keep under 150 words. Use bullet points. Focus on most important skills only.`;

      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        max_tokens: 300,
        temperature: 0.7
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Error analyzing skills gap:', error.message);
      throw new Error('Failed to analyze skills gap');
    }
  }

  /**
   * Generate learning path for career development
   */
  async generateLearningPath(skills, targetRole, userProfile) {
    try {
      const prompt = `Learning path for ${userProfile.currentRole} with ${userProfile.experience} years experience:
      
      Target Skills: ${skills.join(', ')}
      Goal Role: ${targetRole}
      
      Provide 3-month plan with weekly milestones.`;

      const systemPrompt = `Create concise learning plans. Keep under 150 words. Use **Week X:** format. Focus on practical steps.`;

      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        max_tokens: 300,
        temperature: 0.7
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Error generating learning path:', error.message);
      throw new Error('Failed to generate learning path');
    }
  }

  /**
   * Recommend AI skills based on user profile
   */
  async recommendAISkills(userProfile) {
    try {
      const prompt = `AI skills for ${userProfile.currentRole} (${userProfile.experience} years):
      Current Skills: ${userProfile.skills?.join(', ')}
      
      Recommend 3-4 AI skills with priority and timeframe.`;

      const systemPrompt = `Recommend practical AI skills. Keep under 100 words. Use bullet points. Focus on immediate value.`;

      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        max_tokens: 200,
        temperature: 0.7
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Error recommending AI skills:', error.message);
      throw new Error('Failed to recommend AI skills');
    }
  }

  /**
   * Load and format training data from MongoDB exports
   */
  async loadTrainingData(trainingDataPath = 'D:\\Projects\\hackthon\\mongodb\\exports') {
    try {
      const trainingFiles = [
        'career_guidance.jsonl',
        'technical_qa.jsonl',
        'salary_analysis.jsonl',
        'job_market_conversations.jsonl',
        'skills_recommendations.jsonl',
        'company_insights.jsonl'
      ];

      let allTrainingData = [];

      for (const file of trainingFiles) {
        const filePath = path.join(trainingDataPath, file);
        try {
          const content = await fs.readFile(filePath, 'utf-8');
          const lines = content.trim().split('\n');
          
          for (const line of lines) {
            if (line.trim()) {
              const conversation = JSON.parse(line);
              allTrainingData.push(conversation);
            }
          }
        } catch (fileError) {
          console.warn(`Warning: Could not load ${file}:`, fileError.message);
        }
      }

      console.log(`Loaded ${allTrainingData.length} training conversations from ${trainingDataPath}`);
      return allTrainingData;
    } catch (error) {
      console.error('Error loading training data:', error.message);
      throw error;
    }
  }

  /**
   * Load market data from JSON exports for context enhancement
   */
  async loadMarketData(exportsPath = 'D:\\Projects\\hackthon\\mongodb\\exports') {
    try {
      const marketDataFiles = {
        skills: 'skills.json',
        salaryData: 'salary_data.json',
        jobRoles: 'job_roles.json',
        jobCategories: 'job_categories.json',
        companies: 'companies.json',
        marketTrends: 'market_trends.json'
      };

      const marketData = {};

      for (const [key, fileName] of Object.entries(marketDataFiles)) {
        try {
          const filePath = path.join(exportsPath, fileName);
          const content = await fs.readFile(filePath, 'utf-8');
          marketData[key] = JSON.parse(content);
        } catch (fileError) {
          console.warn(`Warning: Could not load ${fileName}:`, fileError.message);
          marketData[key] = [];
        }
      }

      console.log('Loaded market data:', Object.keys(marketData).map(k => `${k}: ${Array.isArray(marketData[k]) ? marketData[k].length : 'object'} items`));
      return marketData;
    } catch (error) {
      console.error('Error loading market data:', error.message);
      return {};
    }
  }

  /**
   * Find relevant training examples based on user context
   */
  findRelevantExamples(userContext, maxExamples = 3) {
    if (!this.trainingData.length) return [];

    const { currentRole, skills, careerGoals } = userContext;
    const searchTerms = [
      currentRole,
      ...(skills || []),
      careerGoals
    ].filter(Boolean).map(term => term.toLowerCase());

    const relevantExamples = this.trainingData
      .filter(conversation => {
        const content = JSON.stringify(conversation).toLowerCase();
        return searchTerms.some(term => content.includes(term));
      })
      .slice(0, maxExamples);

    return relevantExamples;
  }

  /**
   * Generate Modelfile for custom career coach model
   */
  generateModelfile(trainingData) {
    const examples = trainingData.slice(0, 50).map(conv => {
      return `Human: ${conv.messages[0].content}\nAssistant: ${conv.messages[1].content}`;
    }).join('\n\n---\n\n');

    return `FROM ${this.defaultModel}

SYSTEM """You are an expert AI Career Coach specializing in technology careers and AI integration, with deep knowledge of the Indian tech market. You provide personalized career guidance based on current market trends, skill requirements, and AI opportunities in various tech roles.

Your expertise includes:
- Technology career paths and progression in India and globally
- Skills gap analysis and learning recommendations
- AI/ML integration in traditional tech roles
- Market trends and salary insights (provide salaries in Indian Rupees ₹)
- Professional development strategies for the Indian tech ecosystem
- Remote work opportunities and global market access

Always provide specific, actionable advice with learning resources and timelines. When discussing salaries, use Indian Rupees (₹) and consider the Indian market context including companies like TCS, Infosys, Wipro, as well as global tech companies with Indian operations."""

# Training examples
TEMPLATE """{{ if .System }}<|im_start|>system
{{ .System }}<|im_end|>
{{ end }}{{ if .Prompt }}<|im_start|>user
{{ .Prompt }}<|im_end|>
{{ end }}<|im_start|>assistant
"""

# Fine-tuning examples
${examples}

PARAMETER temperature 0.7
PARAMETER top_p 0.9
PARAMETER repeat_penalty 1.1`;
  }

  /**
   * Analyze skills gap for career progression
   */
  async analyzeSkillsGap(currentSkills, targetRole, marketData) {
    const prompt = `Analyze the skills gap for someone transitioning from their current skills to a ${targetRole} role.

Current Skills: ${currentSkills.join(', ')}
Target Role: ${targetRole}

Based on current market trends, what skills are missing and what learning path would you recommend?`;

    const context = {
      currentRole: 'Current position',
      skills: currentSkills,
      marketTrends: marketData?.trends || [],
      careerGoals: `Transition to ${targetRole}`
    };

    return await this.generateCareerAdvice(prompt, context);
  }

  /**
   * Recommend AI skills integration
   */
  async recommendAISkills(currentRole, currentSkills, experience) {
    const prompt = `As a ${currentRole} with ${experience} years experience, recommend top 3 AI skills I should learn. Current skills: ${currentSkills.join(', ')}. 

Provide: Priority AI skills, why they matter for my role, and quick learning approach. Keep under 150 words.`;

    const context = {
      currentRole,
      experience,
      skills: currentSkills,
      aiSkills: ['Python', 'TensorFlow', 'PyTorch', 'LangChain', 'OpenAI API', 'Hugging Face'],
      careerGoals: 'AI skills integration'
    };

    return await this.generateCareerAdvice(prompt, context);
  }

  /**
   * Generate personalized learning path
   */
  async generateLearningPath(userProfile, timeframe = '6 months') {
    const { currentRole, skills, experience, goals } = userProfile;
    
    const prompt = `Create a ${timeframe} learning roadmap for ${currentRole} transitioning to ${goals}.

Current: ${experience} years experience, skills: ${skills.join(', ')}

Provide: 3 key learning phases, essential skills per phase, 1 project per phase. Maximum 200 words.`;

    const context = {
      currentRole,
      experience,
      skills,
      careerGoals: goals
    };

    return await this.generateCareerAdvice(prompt, context);
  }

  /**
   * Check service status
   */
  async checkStatus() {
    try {
      const isRunning = await this.isOllamaRunning();
      const models = await this.getAvailableModels();
      
      return {
        status: isRunning ? 'running' : 'not running',
        host: this.client.baseURL,
        models: models,
        currentModel: this.model
      };
    } catch (error) {
      return {
        status: 'error',
        error: error.message,
        host: this.client.baseURL,
        models: [],
        currentModel: this.model
      };
    }
  }
}

module.exports = OllamaService;