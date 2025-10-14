# 🤖 AI Career Coach

An intelligent career coaching platform powered by Ollama and MongoDB, providing personalized career guidance, AI skills recommendations, and market insights for technology professionals.

## 🎯 Features

- **🤖 AI-Powered Career Coaching**: Intelligent guidance using Ollama LLM models
- **📊 Skills Gap Analysis**: Identify missing skills for career progression
- **🧠 AI Skills Integration**: Personalized AI/ML learning recommendations
- **📈 Market Trends Analysis**: Real-time insights from MongoDB job market data
- **💬 Interactive Chat Interface**: Natural conversation with AI career coach
- **📋 Comprehensive Career Analysis**: Role progression and salary insights
- **⭐ Quick Wins**: Immediate AI productivity improvements
- **🎓 Custom Learning Paths**: Tailored skill development roadmaps

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ 
- **MongoDB** (local or Atlas)
- **Ollama** installed and running (or OpenAI/Gemini API)
- **Parent MongoDB Project** with job market data

### 1. Install Dependencies

```bash
cd ai-career-coach
npm install
```

### 2. Start the Application

Choose one of these methods:

#### Method 1: Using Startup Scripts (Recommended)
```bash
# Windows Command Prompt
start-server.bat

# Windows PowerShell
.\start-server.ps1

# Manual PowerShell
cd "D:\Projects\hackthon\mongodb\ai-career-coach"
$env:PORT="3003"
$env:NODE_ENV="development"
node src/app.js
```

#### Method 2: Using npm commands
```bash
# Production mode
npm start

# Development mode (with nodemon)
npm run dev
```

#### Method 3: Using VS Code Tasks
1. Open the project in VS Code
2. Press `Ctrl+Shift+P`
3. Type "Tasks: Run Task"
4. Select "Start AI Career Coach"

### 3. Access the Application

Open your browser and navigate to: **http://localhost:3003**

### 4. Configuration

Create a `.env` file in the project root:

```env
# Server Configuration
PORT=3003
NODE_ENV=development

# OpenAI Configuration (Using Gemini via OpenAI-compatible API)
OPENAI_API_KEY=your_api_key_here
OPENAI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
OPENAI_MODEL=gemini-2.0-flash-exp
```

## 🚨 Troubleshooting

### Common Issue: "Cannot GET /" or "Unable to connect to remote server"

**Problem**: Server isn't running or running from wrong directory.

**Solutions** (try in order):

#### Solution 1: Use START_HERE.bat (Easiest)
1. Navigate to `D:\Projects\hackthon\mongodb\ai-career-coach\`
2. Double-click `START_HERE.bat`
3. Wait for "🚀 AI Career Coach API running on port 3003"
4. Open browser to http://localhost:3003

#### Solution 2: Manual PowerShell Command
```powershell
Set-Location "D:\Projects\hackthon\mongodb\ai-career-coach"
$env:PORT="3003"
$env:NODE_ENV="development"
node src/app.js
```

#### Solution 3: VS Code Tasks
1. Open project in VS Code
2. Press `Ctrl+Shift+P`
3. Type "Tasks: Run Task"
4. Select "Quick Start (Recommended)"

#### Solution 4: Check Process and Restart
```powershell
# Stop any existing Node processes
Get-Process | Where-Object {$_.ProcessName -eq "node"} | Stop-Process -Force

# Start fresh
cd "D:\Projects\hackthon\mongodb\ai-career-coach"
node src/app.js
```

### Verification Steps
1. ✅ Server shows: "🚀 AI Career Coach API running on port 3003"
2. ✅ MongoDB shows: "Connected to MongoDB successfully"
3. ✅ Browser loads: http://localhost:3003
4. ✅ Health check works: http://localhost:3003/health

### Port Issues
If port 3003 is in use:
```powershell
$env:PORT="3004"  # Use different port
node src/app.js
```

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
```

**Key Environment Variables:**
```env
# Ollama Configuration
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=llama2:7b-chat
OLLAMA_CUSTOM_MODEL=career-coach:latest

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/employee_db
MONGODB_DB_NAME=employee_db

# API Configuration
PORT=3001
NODE_ENV=development
```

### 4. Train Custom Model (Optional)

```bash
# Train custom career coaching model using parent project data
npm run train
```

### 5. Start the Application

```bash
# Start the API server
npm start

# Or for development with auto-reload
npm run dev
```

### 6. Access the Application

- **Web Interface**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/health

## 📡 API Endpoints

### Career Analysis
- `POST /api/career/analyze` - Comprehensive career progression analysis
- `POST /api/career/skills-gap` - Skills gap analysis for target role
- `GET /api/career/paths` - Career path recommendations
- `POST /api/career/salary-analysis` - Salary insights and projections
- `POST /api/career/learning-plan` - Generate personalized learning plan

### AI Skills
- `POST /api/ai-skills/recommendations` - Personalized AI skill recommendations
- `POST /api/ai-skills/roadmap` - Comprehensive AI skills roadmap
- `POST /api/ai-skills/assessment` - AI readiness assessment
- `GET /api/ai-skills/quick-wins` - Immediate AI implementation wins
- `GET /api/ai-skills/resources` - Learning resources and courses

### AI Chat
- `POST /api/chat/career-advice` - AI career coaching conversation
- `POST /api/chat/skills-guidance` - AI skills learning guidance
- `POST /api/chat/interview-prep` - Interview preparation assistance
- `POST /api/chat/salary-negotiation` - Salary negotiation guidance

### System
- `GET /health` - Application health status
- `GET /api/ollama/status` - Ollama service status
- `GET /api/ollama/models` - Available AI models

## 💻 Usage Examples

### 1. Career Analysis

```bash
curl -X POST http://localhost:3001/api/career/analyze \\
  -H "Content-Type: application/json" \\
  -d '{
    "currentRole": "Frontend Developer",
    "experience": 3,
    "skills": ["React", "JavaScript", "CSS", "HTML"],
    "careerGoals": "Become a Full-Stack Developer"
  }'
```

### 2. AI Skills Recommendations

```bash
curl -X POST http://localhost:3001/api/ai-skills/recommendations \\
  -H "Content-Type: application/json" \\
  -d '{
    "currentRole": "Product Manager",
    "currentSkills": ["Project Management", "Analytics"],
    "experience": 4,
    "timeAvailable": "3-5 hours/week"
  }'
```

### 3. Career Coaching Chat

```bash
curl -X POST http://localhost:3001/api/chat/career-advice \\
  -H "Content-Type: application/json" \\
  -d '{
    "message": "How can I transition from marketing to AI product management?",
    "userProfile": {
      "currentRole": "Marketing Manager",
      "experience": 5,
      "skills": ["Digital Marketing", "Analytics"]
    }
  }'
```

## 🏗️ Architecture

### Core Components

1. **Ollama Service** (`src/services/OllamaService.js`)
   - LLM model management and interaction
   - Custom model training and fine-tuning
   - Conversation context handling

2. **Career Analysis Service** (`src/services/CareerAnalysisService.js`)
   - MongoDB data integration
   - Market trends analysis
   - Salary progression modeling
   - Career path identification

3. **AI Skills Service** (`src/services/AISkillsService.js`)
   - AI/ML skills database and recommendations
   - Learning path generation
   - Integration strategies by role
   - Progress tracking and assessment

4. **Express.js API** (`src/app.js`)
   - RESTful endpoints
   - Request validation and error handling
   - File upload for resume analysis
   - Static file serving

5. **Web Interface** (`public/index.html`)
   - Interactive career coaching interface
   - Real-time chat with AI coach
   - Profile management and analysis results
   - Responsive design for all devices

### Data Flow

```
User Input → API Endpoints → Services → MongoDB/Ollama → AI Analysis → Results
```

## 🎓 Training Pipeline

The AI Career Coach includes a sophisticated training pipeline that uses the MongoDB LLM training data from the parent project.

### Training Process

1. **Data Loading**: Loads 1,204 conversation examples from JSONL files
2. **Data Processing**: Formats conversations for Ollama training
3. **Model Creation**: Creates custom career coaching model
4. **Validation**: Tests model with sample queries

### Running Training

```bash
# Full training pipeline
npm run train

# View training logs
tail -f models/training-report.json
```

### Training Data Sources

- `career_guidance.jsonl` - Career counseling conversations
- `technical_qa.jsonl` - Technical interview Q&A
- `salary_analysis.jsonl` - Salary discussions
- `job_market_conversations.jsonl` - Market insights
- `skills_recommendations.jsonl` - Skills guidance
- `career_transitions.jsonl` - Career change advice

## 🔧 Configuration

### Ollama Models

**Recommended Models:**
- `llama2:7b-chat` - General conversation (4GB)
- `mistral:7b-instruct` - Fast responses (4.1GB)
- `codellama:7b-instruct` - Technical guidance (3.8GB)

**Custom Model:**
- `career-coach:latest` - Fine-tuned for career coaching

### Performance Tuning

**Memory Requirements:**
- Minimum: 8GB RAM
- Recommended: 16GB RAM
- GPU: Optional but improves performance

**Model Parameters:**
```javascript
{
  temperature: 0.7,    // Creativity vs consistency
  top_p: 0.9,         // Nucleus sampling
  repeat_penalty: 1.1, // Reduce repetition
  context_length: 4096 // Conversation memory
}
```

## 🧪 Testing

### Manual Testing

```bash
# Health check
curl http://localhost:3001/health

# Test Ollama connection
curl http://localhost:3001/api/ollama/status

# Test career analysis
npm run test-api
```

### Web Interface Testing

1. Open http://localhost:3001
2. Fill out profile form
3. Test each quick action button
4. Use the AI chat interface
5. Verify results display correctly

## 🔍 Troubleshooting

### Common Issues

**1. "Ollama not running"**
```bash
# Solution: Start Ollama service
ollama serve
```

**2. "Model not found"**
```bash
# Solution: Pull required model
ollama pull llama2:7b-chat
```

**3. "MongoDB connection failed"**
```bash
# Solution: Ensure parent project MongoDB is running
cd ../
npm run start:jobs  # Start parent project
```

**4. "Training data not found"**
```bash
# Solution: Generate training data in parent project
cd ../
npm run export:llm
```

**5. "Out of memory errors"**
```bash
# Solution: Use smaller model or increase RAM
ollama pull llama2:7b-chat  # Instead of larger models
```

### Debug Mode

```bash
# Enable verbose logging
DEBUG=* npm run dev

# Check Ollama logs
ollama logs

# View API logs
tail -f logs/career-coach.log
```

## 📊 Features Deep Dive

### 1. AI Skills Recommendations

- **Assessment**: Evaluates current AI readiness
- **Personalization**: Role-specific skill recommendations
- **Prioritization**: High-impact skills identified first
- **Learning Paths**: Structured progression plans
- **Time Management**: Recommendations based on available time

### 2. Career Progression Analysis

- **Market Data**: Real-time job market insights
- **Salary Analysis**: Compensation trends and projections
- **Path Identification**: Multiple career advancement routes
- **Timeline Planning**: Realistic progression schedules
- **Skill Mapping**: Required skills for target roles

### 3. AI-Powered Chat

- **Context Awareness**: Remembers conversation history
- **Role Adaptation**: Responses tailored to user's role
- **Market Integration**: Uses current job market data
- **Specialized Guidance**: Interview prep, salary negotiation
- **Learning Support**: AI skills development coaching

### 4. Quick Wins Implementation

- **Immediate Impact**: Tools for instant productivity gains
- **Role-Specific**: Customized for different job functions
- **Implementation Guides**: Step-by-step setup instructions
- **Impact Measurement**: Expected productivity improvements
- **Progressive Enhancement**: Building from basic to advanced

## 🚀 Deployment

### Production Setup

1. **Environment Configuration**
   ```env
   NODE_ENV=production
   PORT=3001
   MONGODB_URI=mongodb+srv://your-atlas-connection
   ```

2. **Process Management**
   ```bash
   # Using PM2
   npm install -g pm2
   pm2 start src/app.js --name "ai-career-coach"
   ```

3. **Reverse Proxy (Nginx)**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3001;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
EXPOSE 3001

CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Development Guidelines

- Follow existing code style
- Add JSDoc comments for new functions
- Test all API endpoints
- Update documentation for new features
- Ensure Ollama compatibility

## 📄 License

MIT License - see LICENSE file for details.

## 🔗 Related Projects

- **Parent MongoDB Project**: Employee database and job market data
- **Ollama**: Local LLM runtime
- **MongoDB**: Database for career and job market data

## 📞 Support

- **Issues**: Create GitHub issues for bugs or feature requests
- **Documentation**: Check this README and API docs
- **Community**: Join discussions in project repository

---

**🎯 Ready to accelerate your career with AI?** Start your AI Career Coach journey today!

```bash
npm install
npm run install-ollama
ollama serve
npm start
```

Open http://localhost:3001 and begin your personalized career coaching experience!