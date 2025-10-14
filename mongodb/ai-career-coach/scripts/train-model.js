const fs = require('fs').promises;
const path = require('path');
const axios = require('axios');

class OllamaTrainingPipeline {
  constructor() {
    this.ollamaHost = process.env.OLLAMA_HOST || 'http://localhost:11434';
    this.baseModel = process.env.OLLAMA_MODEL || 'llama2:7b-chat';
    this.customModel = process.env.OLLAMA_CUSTOM_MODEL || 'career-coach:latest';
    this.trainingDataPath = process.env.TRAINING_DATA_PATH || '../exports';
    this.maxTrainingSamples = parseInt(process.env.MAX_TRAINING_SAMPLES) || 1000;
  }

  /**
   * Main training pipeline execution
   */
  async runTrainingPipeline() {
    console.log('🚀 Starting AI Career Coach Training Pipeline...');
    
    try {
      // Step 1: Verify Ollama is running
      await this.verifyOllamaService();
      
      // Step 2: Load and prepare training data
      const trainingData = await this.loadTrainingData();
      
      // Step 3: Process and format data for Ollama
      const formattedData = await this.formatTrainingData(trainingData);
      
      // Step 4: Create Modelfile
      const modelfile = await this.createModelfile(formattedData);
      
      // Step 5: Create custom model
      await this.createCustomModel(modelfile);
      
      // Step 6: Test the trained model
      await this.testTrainedModel();
      
      console.log('✅ Training pipeline completed successfully!');
      console.log(`🎯 Custom model '${this.customModel}' is ready for use`);
      
    } catch (error) {
      console.error('❌ Training pipeline failed:', error.message);
      throw error;
    }
  }

  /**
   * Verify Ollama service is running
   */
  async verifyOllamaService() {
    console.log('🔍 Verifying Ollama service...');
    
    try {
      const response = await axios.get(`${this.ollamaHost}/api/tags`);
      console.log('✅ Ollama service is running');
      
      // Check if base model exists
      const models = response.data.models || [];
      const baseModelExists = models.some(model => model.name.includes(this.baseModel.split(':')[0]));
      
      if (!baseModelExists) {
        console.log(`📥 Base model '${this.baseModel}' not found. Pulling model...`);
        await this.pullBaseModel();
      } else {
        console.log(`✅ Base model '${this.baseModel}' is available`);
      }
      
    } catch (error) {
      throw new Error(`Ollama service not accessible: ${error.message}. Please ensure Ollama is running with 'ollama serve'`);
    }
  }

  /**
   * Pull base model if not available
   */
  async pullBaseModel() {
    try {
      console.log(`📥 Pulling base model: ${this.baseModel}...`);
      
      const response = await axios.post(`${this.ollamaHost}/api/pull`, {
        name: this.baseModel
      });
      
      console.log(`✅ Base model '${this.baseModel}' pulled successfully`);
      
    } catch (error) {
      throw new Error(`Failed to pull base model: ${error.message}`);
    }
  }

  /**
   * Load training data from exports directory
   */
  async loadTrainingData() {
    console.log('📂 Loading training data...');
    
    const trainingFiles = [
      'career_guidance.jsonl',
      'technical_qa.jsonl',
      'salary_analysis.jsonl',
      'job_market_conversations.jsonl',
      'skills_recommendations.jsonl',
      'career_transitions.jsonl'
    ];

    let allTrainingData = [];
    
    for (const filename of trainingFiles) {
      const filePath = path.resolve(this.trainingDataPath, filename);
      
      try {
        console.log(`  📄 Loading ${filename}...`);
        
        const content = await fs.readFile(filePath, 'utf-8');
        const lines = content.trim().split('\n');
        
        for (const line of lines) {
          if (line.trim()) {
            try {
              const conversation = JSON.parse(line);
              allTrainingData.push({
                ...conversation,
                source: filename
              });
            } catch (parseError) {
              console.warn(`    ⚠️ Skipping invalid JSON in ${filename}: ${line.substring(0, 100)}...`);
            }
          }
        }
        
        console.log(`    ✅ Loaded ${lines.length} conversations from ${filename}`);
        
      } catch (fileError) {
        console.warn(`    ⚠️ Warning: Could not load ${filename}: ${fileError.message}`);
      }
    }

    console.log(`📊 Total training data loaded: ${allTrainingData.length} conversations`);
    
    if (allTrainingData.length === 0) {
      throw new Error('No training data found. Please ensure export files exist in the exports directory.');
    }

    // Limit training samples if specified
    if (allTrainingData.length > this.maxTrainingSamples) {
      console.log(`🎯 Limiting to ${this.maxTrainingSamples} samples for training`);
      allTrainingData = this.selectDiverseTrainingSamples(allTrainingData);
    }

    return allTrainingData;
  }

  /**
   * Select diverse training samples for better model performance
   */
  selectDiverseTrainingSamples(allData) {
    const samplesBySource = {};
    
    // Group by source file
    allData.forEach(sample => {
      if (!samplesBySource[sample.source]) {
        samplesBySource[sample.source] = [];
      }
      samplesBySource[sample.source].push(sample);
    });

    // Calculate samples per source to maintain diversity
    const sources = Object.keys(samplesBySource);
    const samplesPerSource = Math.floor(this.maxTrainingSamples / sources.length);
    
    let selectedSamples = [];
    
    sources.forEach(source => {
      const sourceSamples = samplesBySource[source];
      const selected = sourceSamples
        .sort(() => Math.random() - 0.5) // Shuffle
        .slice(0, samplesPerSource);
      
      selectedSamples.push(...selected);
      console.log(`  📊 Selected ${selected.length} samples from ${source}`);
    });

    return selectedSamples;
  }

  /**
   * Format training data for Ollama model training
   */
  async formatTrainingData(trainingData) {
    console.log('🔄 Formatting training data for Ollama...');
    
    const formattedExamples = [];
    
    trainingData.forEach((conversation, index) => {
      try {
        if (conversation.messages && conversation.messages.length >= 2) {
          const userMessage = conversation.messages[0];
          const assistantMessage = conversation.messages[1];
          
          if (userMessage.role === 'user' && assistantMessage.role === 'assistant') {
            formattedExamples.push({
              prompt: userMessage.content,
              response: assistantMessage.content,
              context: conversation.context || {},
              source: conversation.source
            });
          }
        }
      } catch (error) {
        console.warn(`⚠️ Skipping malformed conversation ${index}: ${error.message}`);
      }
    });

    console.log(`✅ Formatted ${formattedExamples.length} training examples`);
    
    return formattedExamples;
  }

  /**
   * Create Modelfile for custom career coach model
   */
  async createModelfile(trainingData) {
    console.log('📝 Creating Modelfile for custom model...');
    
    // Select representative examples for the Modelfile
    const exampleCount = Math.min(50, trainingData.length);
    const selectedExamples = trainingData
      .sort(() => Math.random() - 0.5)
      .slice(0, exampleCount);

    // Create conversation examples string
    const conversationExamples = selectedExamples
      .map(example => `Human: ${example.prompt}\nAssistant: ${example.response}`)
      .join('\n\n---\n\n');

    const modelfile = `FROM ${this.baseModel}

SYSTEM """You are an expert AI Career Coach specializing in technology careers, AI integration, and professional development. You provide personalized, actionable career guidance based on current market trends, emerging technologies, and individual career goals.

Your expertise includes:
- Technology career paths and progression strategies
- AI/ML skills integration for various roles
- Skills gap analysis and learning path recommendations
- Market trends and salary insights
- Interview preparation and career transitions
- Professional development and networking strategies

Key principles:
1. Provide specific, actionable advice tailored to the user's role and experience
2. Focus on practical steps that can be implemented immediately
3. Integrate AI/ML learning opportunities into all recommendations
4. Consider current market trends and future job market evolution
5. Balance technical skills with soft skills development
6. Encourage continuous learning and adaptation

Always structure your responses with:
- Clear, prioritized recommendations
- Specific learning resources and timelines
- Practical application examples
- Next steps and milestones

Keep responses concise but comprehensive, using bullet points for better readability."""

TEMPLATE """{{ if .System }}<|im_start|>system
{{ .System }}<|im_end|>
{{ end }}{{ if .Prompt }}<|im_start|>user
{{ .Prompt }}<|im_end|>
{{ end }}<|im_start|>assistant
{{ .Response }}<|im_end|>
"""

# Training examples for career coaching context
${conversationExamples}

# Model parameters optimized for career coaching
PARAMETER temperature 0.7
PARAMETER top_p 0.9
PARAMETER repeat_penalty 1.1
PARAMETER top_k 40
PARAMETER num_ctx 4096

# Stop sequences
PARAMETER stop "<|im_start|>"
PARAMETER stop "<|im_end|>"`;

    // Save Modelfile
    const modelDir = path.join(__dirname, '../models');
    await fs.mkdir(modelDir, { recursive: true });
    
    const modelfilePath = path.join(modelDir, 'Modelfile');
    await fs.writeFile(modelfilePath, modelfile);
    
    console.log(`✅ Modelfile created: ${modelfilePath}`);
    console.log(`📊 Included ${selectedExamples.length} training examples`);
    
    return modelfile;
  }

  /**
   * Create custom model using Ollama
   */
  async createCustomModel(modelfile) {
    console.log(`🏗️ Creating custom model: ${this.customModel}...`);
    
    try {
      const response = await axios.post(`${this.ollamaHost}/api/create`, {
        name: this.customModel,
        modelfile: modelfile
      }, {
        timeout: 600000 // 10 minutes timeout for model creation
      });

      console.log(`✅ Custom model '${this.customModel}' created successfully`);
      
      // Verify the model was created
      await this.verifyCustomModel();
      
    } catch (error) {
      throw new Error(`Failed to create custom model: ${error.message}`);
    }
  }

  /**
   * Verify custom model was created successfully
   */
  async verifyCustomModel() {
    try {
      const response = await axios.get(`${this.ollamaHost}/api/tags`);
      const models = response.data.models || [];
      
      const customModelExists = models.some(model => 
        model.name === this.customModel || model.name.startsWith(this.customModel.split(':')[0])
      );

      if (customModelExists) {
        console.log(`✅ Custom model '${this.customModel}' verified and ready`);
      } else {
        throw new Error(`Custom model '${this.customModel}' not found in available models`);
      }
      
    } catch (error) {
      throw new Error(`Failed to verify custom model: ${error.message}`);
    }
  }

  /**
   * Test the trained model with sample queries
   */
  async testTrainedModel() {
    console.log('🧪 Testing trained model with sample queries...');
    
    const testQueries = [
      'I\'m a frontend developer with 3 years experience. How can I transition to AI/ML?',
      'What AI skills should a product manager learn in 2024?',
      'I want to negotiate my salary as a software engineer. Any advice?',
      'What are the most in-demand skills for developers right now?'
    ];

    for (let i = 0; i < testQueries.length; i++) {
      const query = testQueries[i];
      console.log(`\n🔸 Test ${i + 1}: ${query}`);
      
      try {
        const response = await axios.post(`${this.ollamaHost}/api/generate`, {
          model: this.customModel,
          prompt: query,
          stream: false,
          options: {
            temperature: 0.7,
            top_p: 0.9,
            max_tokens: 500
          }
        }, {
          timeout: 30000 // 30 seconds timeout
        });

        const answer = response.data.response;
        console.log(`✅ Response: ${answer.substring(0, 200)}${answer.length > 200 ? '...' : ''}`);
        
      } catch (error) {
        console.error(`❌ Test ${i + 1} failed: ${error.message}`);
      }
    }

    console.log('\n🎯 Model testing completed');
  }

  /**
   * Generate training report
   */
  async generateTrainingReport(trainingData, startTime) {
    const endTime = new Date();
    const duration = Math.round((endTime - startTime) / 1000);
    
    const report = {
      timestamp: endTime.toISOString(),
      duration: `${duration} seconds`,
      baseModel: this.baseModel,
      customModel: this.customModel,
      trainingData: {
        totalSamples: trainingData.length,
        sourceBreakdown: this.getSourceBreakdown(trainingData),
        maxSamples: this.maxTrainingSamples
      },
      modelConfiguration: {
        temperature: 0.7,
        top_p: 0.9,
        repeat_penalty: 1.1,
        context_length: 4096
      },
      nextSteps: [
        'Test the model with various career coaching scenarios',
        'Fine-tune parameters based on response quality',
        'Collect user feedback for continuous improvement',
        'Monitor model performance in production'
      ]
    };

    // Save report
    const reportPath = path.join(__dirname, '../models', 'training-report.json');
    await fs.writeFile(reportPath, JSON.stringify(report, null, 2));
    
    console.log('\n📊 Training Report:');
    console.log(`   Duration: ${report.duration}`);
    console.log(`   Training samples: ${report.trainingData.totalSamples}`);
    console.log(`   Custom model: ${report.customModel}`);
    console.log(`   Report saved: ${reportPath}`);
    
    return report;
  }

  /**
   * Get breakdown of training data by source
   */
  getSourceBreakdown(trainingData) {
    const breakdown = {};
    
    trainingData.forEach(sample => {
      if (!breakdown[sample.source]) {
        breakdown[sample.source] = 0;
      }
      breakdown[sample.source]++;
    });

    return breakdown;
  }
}

// CLI execution
async function main() {
  const startTime = new Date();
  
  try {
    const pipeline = new OllamaTrainingPipeline();
    await pipeline.runTrainingPipeline();
    
    // Generate training report
    const trainingData = await pipeline.loadTrainingData();
    await pipeline.generateTrainingReport(trainingData, startTime);
    
    console.log('\n🎉 AI Career Coach training completed successfully!');
    console.log('\n📋 Next Steps:');
    console.log('1. Start the AI Career Coach API: npm start');
    console.log('2. Test the custom model via API endpoints');
    console.log('3. Collect user feedback and iterate');
    
  } catch (error) {
    console.error('\n❌ Training failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Ensure Ollama is running: ollama serve');
    console.log('2. Check training data exists in exports directory');
    console.log('3. Verify sufficient disk space for model creation');
    console.log('4. Check Ollama logs: ollama logs');
    
    process.exit(1);
  }
}

// Export for programmatic use
module.exports = OllamaTrainingPipeline;

// Run if called directly
if (require.main === module) {
  main();
}