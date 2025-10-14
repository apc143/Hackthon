const path = require('path');
const fs = require('fs').promises;

/**
 * Setup script for Ollama installation and configuration
 */
class OllamaSetup {
  constructor() {
    this.platform = process.platform;
    this.arch = process.arch;
  }

  /**
   * Main setup execution
   */
  async runSetup() {
    console.log('🚀 Setting up Ollama for AI Career Coach...');
    
    try {
      // Check if Ollama is already installed
      const isInstalled = await this.checkOllamaInstallation();
      
      if (isInstalled) {
        console.log('✅ Ollama is already installed');
        await this.verifyOllamaService();
      } else {
        console.log('📦 Ollama not found. Please install Ollama manually.');
        this.printInstallationInstructions();
      }
      
      // Setup recommended models
      await this.setupRecommendedModels();
      
      // Create environment configuration
      await this.createEnvironmentConfig();
      
      console.log('\n🎉 Ollama setup completed!');
      this.printUsageInstructions();
      
    } catch (error) {
      console.error('❌ Setup failed:', error.message);
      this.printTroubleshootingGuide();
    }
  }

  /**
   * Check if Ollama is installed
   */
  async checkOllamaInstallation() {
    try {
      const { spawn } = require('child_process');
      
      return new Promise((resolve) => {
        const process = spawn('ollama', ['--version'], { stdio: 'pipe' });
        
        process.on('close', (code) => {
          resolve(code === 0);
        });
        
        process.on('error', () => {
          resolve(false);
        });
      });
      
    } catch (error) {
      return false;
    }
  }

  /**
   * Verify Ollama service is accessible
   */
  async verifyOllamaService() {
    try {
      const axios = require('axios');
      const response = await axios.get('http://localhost:11434/api/tags', { timeout: 5000 });
      
      console.log('✅ Ollama service is running');
      
      const models = response.data.models || [];
      console.log(`📊 Available models: ${models.length}`);
      
      if (models.length > 0) {
        models.forEach(model => {
          console.log(`   - ${model.name} (${this.formatBytes(model.size)})`);
        });
      }
      
      return true;
      
    } catch (error) {
      console.log('⚠️ Ollama service not running. Starting service...');
      return this.startOllamaService();
    }
  }

  /**
   * Start Ollama service
   */
  async startOllamaService() {
    try {
      console.log('🔄 Starting Ollama service...');
      
      if (this.platform === 'win32') {
        console.log('💡 On Windows, Ollama should start automatically after installation.');
        console.log('   If not, run: ollama serve');
      } else {
        console.log('💡 Starting Ollama service...');
        console.log('   Run: ollama serve');
      }
      
      return false; // User needs to start manually
      
    } catch (error) {
      console.error('Failed to start Ollama service:', error.message);
      return false;
    }
  }

  /**
   * Setup recommended models for career coaching
   */
  async setupRecommendedModels() {
    console.log('\n📦 Setting up recommended models...');
    
    const recommendedModels = [
      {
        name: 'llama2:7b-chat',
        description: 'General purpose conversational model (4GB)',
        priority: 'high'
      },
      {
        name: 'codellama:7b-instruct',
        description: 'Code-focused model for technical guidance (3.8GB)',
        priority: 'medium'
      },
      {
        name: 'mistral:7b-instruct',
        description: 'Fast and efficient instruction model (4.1GB)',
        priority: 'medium'
      }
    ];

    console.log('\n🎯 Recommended models for AI Career Coach:');
    recommendedModels.forEach((model, index) => {
      console.log(`${index + 1}. ${model.name}`);
      console.log(`   ${model.description}`);
      console.log(`   Priority: ${model.priority}\n`);
    });

    console.log('💡 To download models, run:');
    recommendedModels.forEach(model => {
      console.log(`   ollama pull ${model.name}`);
    });

    console.log('\n⚠️ Note: Each model requires several GB of disk space and memory');
    console.log('   Start with llama2:7b-chat for general career coaching');
  }

  /**
   * Create environment configuration
   */
  async createEnvironmentConfig() {
    console.log('\n⚙️ Creating environment configuration...');
    
    const envConfig = `# AI Career Coach Environment Configuration

# Ollama Configuration
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=llama2:7b-chat
OLLAMA_CUSTOM_MODEL=career-coach:latest

# MongoDB Configuration (from parent project)
MONGODB_URI=mongodb://localhost:27017/employee_db
MONGODB_DB_NAME=employee_db

# API Configuration
PORT=3001
NODE_ENV=development
API_VERSION=v1

# Training Configuration
TRAINING_DATA_PATH=../exports
MAX_TRAINING_SAMPLES=1000
LEARNING_RATE=0.001
EPOCHS=10

# Career Coach Configuration
MAX_CAREER_SUGGESTIONS=5
SKILLS_UPDATE_INTERVAL=24h
AI_SKILLS_WEIGHT=0.3
MARKET_TRENDS_WEIGHT=0.4
EXPERIENCE_WEIGHT=0.3

# Security
JWT_SECRET=change-this-in-production-${Date.now()}
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
LOG_FILE=logs/career-coach.log`;

    const envPath = path.join(__dirname, '../.env');
    
    try {
      // Check if .env already exists
      await fs.access(envPath);
      console.log('⚠️ .env file already exists. Creating .env.new instead.');
      await fs.writeFile(path.join(__dirname, '../.env.new'), envConfig);
      console.log('✅ Environment template created: .env.new');
    } catch (error) {
      // .env doesn't exist, create it
      await fs.writeFile(envPath, envConfig);
      console.log('✅ Environment configuration created: .env');
    }
  }

  /**
   * Print installation instructions
   */
  printInstallationInstructions() {
    console.log('\n📋 Ollama Installation Instructions:');
    console.log('=====================================');
    
    switch (this.platform) {
      case 'win32':
        console.log('Windows:');
        console.log('1. Download Ollama from: https://ollama.ai/download');
        console.log('2. Run the installer (OllamaSetup.exe)');
        console.log('3. Restart your terminal/PowerShell');
        console.log('4. Verify installation: ollama --version');
        break;
        
      case 'darwin':
        console.log('macOS:');
        console.log('Option 1 - Download:');
        console.log('1. Download Ollama from: https://ollama.ai/download');
        console.log('2. Drag Ollama.app to Applications');
        console.log('3. Run Ollama from Applications');
        console.log('\nOption 2 - Homebrew:');
        console.log('1. brew install ollama');
        console.log('2. ollama serve');
        break;
        
      case 'linux':
        console.log('Linux:');
        console.log('1. curl -fsSL https://ollama.ai/install.sh | sh');
        console.log('2. ollama serve');
        console.log('\nAlternatively:');
        console.log('1. Download from: https://ollama.ai/download/linux');
        console.log('2. Make executable and run');
        break;
        
      default:
        console.log('Unsupported platform. Please visit: https://ollama.ai/download');
    }

    console.log('\nAfter installation:');
    console.log('1. Open a new terminal/command prompt');
    console.log('2. Run: ollama serve');
    console.log('3. In another terminal, run: npm run install-ollama');
  }

  /**
   * Print usage instructions
   */
  printUsageInstructions() {
    console.log('\n🎯 Next Steps:');
    console.log('=============');
    console.log('1. Start Ollama service:');
    console.log('   ollama serve');
    console.log('');
    console.log('2. Download a model (choose one):');
    console.log('   ollama pull llama2:7b-chat        # Recommended for start');
    console.log('   ollama pull mistral:7b-instruct   # Alternative option');
    console.log('   ollama pull codellama:7b-instruct # For technical focus');
    console.log('');
    console.log('3. Install project dependencies:');
    console.log('   npm install');
    console.log('');
    console.log('4. Train custom model (optional):');
    console.log('   npm run train');
    console.log('');
    console.log('5. Start AI Career Coach:');
    console.log('   npm start');
    console.log('');
    console.log('6. Test the API:');
    console.log('   http://localhost:3001/health');
    console.log('   http://localhost:3001/api');
  }

  /**
   * Print troubleshooting guide
   */
  printTroubleshootingGuide() {
    console.log('\n🔧 Troubleshooting:');
    console.log('===================');
    console.log('');
    console.log('Problem: "ollama: command not found"');
    console.log('Solution: Install Ollama first (see instructions above)');
    console.log('');
    console.log('Problem: "Connection refused to localhost:11434"');
    console.log('Solution: Start Ollama service with: ollama serve');
    console.log('');
    console.log('Problem: Model download fails');
    console.log('Solution: Check internet connection and disk space');
    console.log('         Each model needs 3-8GB of space');
    console.log('');
    console.log('Problem: Out of memory errors');
    console.log('Solution: Use smaller models or increase system RAM');
    console.log('         Minimum 8GB RAM recommended for 7B models');
    console.log('');
    console.log('Problem: Slow model responses');
    console.log('Solution: Use GPU acceleration if available');
    console.log('         Check Ollama GPU support documentation');
    console.log('');
    console.log('For more help:');
    console.log('- Ollama Documentation: https://github.com/ollama/ollama');
    console.log('- AI Career Coach Issues: Check project README');
  }

  /**
   * Format bytes to human readable string
   */
  formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }
}

// CLI execution
async function main() {
  const setup = new OllamaSetup();
  await setup.runSetup();
}

// Export for programmatic use
module.exports = OllamaSetup;

// Run if called directly
if (require.main === module) {
  main();
}