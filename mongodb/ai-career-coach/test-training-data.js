const OllamaService = require('./src/services/OllamaService');

async function testTrainingData() {
  console.log('🧪 Testing Training Data Integration...\n');
  
  const service = new OllamaService();
  
  try {
    // Initialize the service (this will load training data)
    await service.initialize();
    
    console.log('✅ Service initialized');
    console.log(`📊 Training data loaded: ${service.trainingData.length} conversations`);
    console.log(`📈 Market data loaded: ${Object.keys(service.marketData).length} datasets`);
    
    if (service.marketData.skills && service.marketData.skills.length > 0) {
      console.log(`🎯 Top skills in database: ${service.marketData.skills.slice(0, 5).map(s => s.name || s.skill_name).join(', ')}`);
    }
    
    // Test career advice generation with context
    console.log('\n🚀 Testing AI Response with Market Data...');
    
    const testContext = {
      currentRole: 'Junior Developer',
      experience: 2,
      skills: ['JavaScript', 'React'],
      careerGoals: 'Become a Senior Developer'
    };
    
    const response = await service.generateCareerAdvice(
      'What skills should I focus on to advance my career?',
      testContext
    );
    
    console.log('\n💡 AI Response:');
    console.log('─'.repeat(50));
    console.log(response);
    console.log('─'.repeat(50));
    
    console.log('\n✅ Training data integration test completed successfully!');
    
  } catch (error) {
    console.error('❌ Error testing training data:', error.message);
  }
}

testTrainingData();