const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

// Import services
const OllamaService = require('./services/OllamaService');
const CareerAnalysisService = require('./services/CareerAnalysisService');
const AISkillsService = require('./services/AISkillsService');
const CustomRolesService = require('./services/CustomRolesService');

// Import routes
const careerRoutes = require('./routes/career');
const aiSkillsRoutes = require('./routes/aiSkills');
const chatRoutes = require('./routes/chat');
const customRolesRoutes = require('./routes/customRoles');

const app = express();
const PORT = process.env.PORT || 3003; // Use environment variable or default to 3003

// Initialize services
const ollamaService = new OllamaService();
const careerAnalysisService = new CareerAnalysisService();
const aiSkillsService = new AISkillsService();
const customRolesService = new CustomRolesService();

// Middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
            scriptSrcAttr: ["'none'"], // Explicitly disable inline event handlers (we're using event listeners now)
            styleSrc: ["'self'", "'unsafe-inline'"],
            fontSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'"]
        }
    }
}));
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Make services available to routes
app.use((req, res, next) => {
  req.services = {
    ollama: ollamaService,
    careerAnalysis: careerAnalysisService,
    aiSkills: aiSkillsService,
    customRolesService: customRolesService
  };
  next();
});

// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    const isOllamaRunning = await ollamaService.isOllamaRunning();
    
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      services: {
        api: 'running',
        ollama: isOllamaRunning ? 'connected' : 'disconnected',
        mongodb: 'checking...' // Will be updated after DB connection
      },
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development'
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      error: error.message
    });
  }
});

// Root route - serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// API Routes
app.use('/api/career', careerRoutes);
app.use('/api/ai-skills', aiSkillsRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/custom-roles', customRolesRoutes);

// API Overview endpoint
app.get('/api', (req, res) => {
  res.json({
    name: 'AI Career Coach API',
    version: '1.0.0',
    description: 'AI-powered career coaching with Ollama integration',
    endpoints: {
      career: {
        '/api/career/analyze': 'POST - Analyze career progression opportunities',
        '/api/career/skills-gap': 'POST - Analyze skills gap for target role',
        '/api/career/paths': 'GET - Get career path recommendations',
        '/api/career/profile': 'POST - Create/update user profile'
      },
      aiSkills: {
        '/api/ai-skills/recommendations': 'POST - Get personalized AI skill recommendations',
        '/api/ai-skills/roadmap': 'POST - Generate AI skills learning roadmap',
        '/api/ai-skills/assessment': 'POST - Assess current AI readiness',
        '/api/ai-skills/quick-wins': 'GET - Get quick AI implementation wins'
      },
      chat: {
        '/api/chat/career-advice': 'POST - Get AI career coaching advice',
        '/api/chat/skills-guidance': 'POST - Get AI skills learning guidance',
        '/api/chat/conversation': 'POST - General career coaching conversation'
      },
      system: {
        '/health': 'GET - System health check',
        '/api/ollama/status': 'GET - Ollama service status',
        '/api/ollama/models': 'GET - Available AI models'
      }
    }
  });
});

// Ollama management endpoints
app.get('/api/ollama/status', async (req, res) => {
  try {
    const isRunning = await ollamaService.isOllamaRunning();
    const models = isRunning ? await ollamaService.getAvailableModels() : [];
    
    res.json({
      status: isRunning ? 'running' : 'stopped',
      host: process.env.OLLAMA_HOST || 'http://localhost:11434',
      models: models,
      defaultModel: process.env.OLLAMA_MODEL || 'llama2:7b-chat',
      customModel: process.env.OLLAMA_CUSTOM_MODEL || 'career-coach:latest'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to check Ollama status',
      message: error.message
    });
  }
});

app.get('/api/ollama/models', async (req, res) => {
  try {
    const models = await ollamaService.getAvailableModels();
    res.json({
      models: models,
      count: models.length
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch models',
      message: error.message
    });
  }
});

app.post('/api/ollama/pull', async (req, res) => {
  try {
    const { modelName } = req.body;
    
    if (!modelName) {
      return res.status(400).json({
        error: 'Model name is required',
        example: { modelName: 'llama2:7b-chat' }
      });
    }

    const result = await ollamaService.pullModel(modelName);
    res.json({
      message: `Model ${modelName} pulled successfully`,
      result: result
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to pull model',
      message: error.message
    });
  }
});

// File upload endpoint for resume analysis
const multer = require('multer');
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf' || file.mimetype.startsWith('text/')) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and text files are allowed'));
    }
  }
});

app.post('/api/career/analyze-resume', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'Resume file is required',
        supportedFormats: ['PDF', 'TXT']
      });
    }

    // Extract text from resume (basic implementation)
    const fs = require('fs').promises;
    let resumeText = '';
    
    if (req.file.mimetype === 'application/pdf') {
      const pdfParse = require('pdf-parse');
      const dataBuffer = await fs.readFile(req.file.path);
      const pdfData = await pdfParse(dataBuffer);
      resumeText = pdfData.text;
    } else {
      resumeText = await fs.readFile(req.file.path, 'utf-8');
    }

    // Analyze resume with AI
    const prompt = `Analyze this resume and provide career insights:

${resumeText}

Please provide:
1. Current role and experience level assessment
2. Key skills identified
3. Career progression recommendations
4. Skills gap analysis
5. AI skills integration opportunities

Keep the response structured and actionable.`;

    const analysis = await ollamaService.generateCareerAdvice(prompt, {
      careerGoals: 'Resume analysis and career guidance'
    });

    // Clean up uploaded file
    await fs.unlink(req.file.path);

    res.json({
      analysis: analysis,
      extractedText: resumeText.substring(0, 500) + '...', // First 500 chars for verification
      recommendations: {
        nextSteps: [
          'Review the AI analysis and recommendations',
          'Update your profile with extracted information',
          'Explore recommended learning paths',
          'Connect with career coaching chat for personalized guidance'
        ]
      }
    });

  } catch (error) {
    // Clean up file on error
    if (req.file) {
      try {
        await require('fs').promises.unlink(req.file.path);
      } catch (cleanupError) {
        console.error('Failed to cleanup uploaded file:', cleanupError);
      }
    }

    res.status(500).json({
      error: 'Failed to analyze resume',
      message: error.message
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('API Error:', error);
  
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        error: 'File too large',
        message: 'Resume file must be smaller than 5MB'
      });
    }
  }

  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    message: `Cannot ${req.method} ${req.originalUrl}`,
    availableEndpoints: '/api'
  });
});

// Initialize services and start server
async function startServer() {
  try {
    // Initialize database connections
    console.log('Initializing AI Career Coach services...');
    
    await careerAnalysisService.initialize();
    console.log('✓ Career Analysis Service initialized');

    // Initialize custom roles service
    await customRolesService.loadCustomRoles();
    console.log('✓ Custom Roles Service initialized');

    // Store common data for reference
    const fs = require('fs');
    const path = require('path');
    
    // Load roles
    try {
      const commonRolesPath = path.join(__dirname, '../common-roles.json');
      const commonRolesData = fs.readFileSync(commonRolesPath, 'utf-8');
      app.locals.commonRoles = JSON.parse(commonRolesData);
      console.log(`✓ Loaded ${app.locals.commonRoles.length} predefined roles`);
    } catch (error) {
      console.warn('⚠ Could not load common roles file, using empty array');
      app.locals.commonRoles = [];
    }

    // Load skills
    try {
      const commonSkillsPath = path.join(__dirname, '../common-skills.json');
      const commonSkillsData = fs.readFileSync(commonSkillsPath, 'utf-8');
      app.locals.commonSkills = JSON.parse(commonSkillsData);
      console.log(`✓ Loaded ${app.locals.commonSkills.length} predefined skills`);
    } catch (error) {
      console.warn('⚠ Could not load common skills file, using empty array');
      app.locals.commonSkills = [];
    }

    // Load goals
    try {
      const commonGoalsPath = path.join(__dirname, '../common-goals.json');
      const commonGoalsData = fs.readFileSync(commonGoalsPath, 'utf-8');
      app.locals.commonGoals = JSON.parse(commonGoalsData);
      console.log(`✓ Loaded ${app.locals.commonGoals.length} predefined goals`);
    } catch (error) {
      console.warn('⚠ Could not load common goals file, using empty array');
      app.locals.commonGoals = [];
    }

    // Check Ollama connection
    const isOllamaRunning = await ollamaService.isOllamaRunning();
    if (isOllamaRunning) {
      console.log('✓ Ollama service connected');
    } else {
      console.warn('⚠ Ollama service not running - some features may be limited');
      console.log('To start Ollama: ollama serve');
    }

    // Start HTTP server
    app.listen(PORT, () => {
      console.log(`🚀 AI Career Coach API running on port ${PORT}`);
      console.log(`📚 API documentation: http://localhost:${PORT}/api`);
      console.log(`❤️ Health check: http://localhost:${PORT}/health`);
      console.log(`🤖 Ollama status: http://localhost:${PORT}/api/ollama/status`);
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`🌐 Frontend: http://localhost:${PORT}`);
      }
    });

  } catch (error) {
    console.error('Failed to start AI Career Coach:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down AI Career Coach...');
  
  try {
    await careerAnalysisService.close();
    console.log('✓ Database connections closed');
  } catch (error) {
    console.error('Error during shutdown:', error);
  }
  
  process.exit(0);
});

// Start the server
if (require.main === module) {
  startServer();
}

module.exports = app;