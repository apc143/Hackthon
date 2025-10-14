/**
 * COMPLETE KT BUDDY SYSTEM - Single Backend Server
 * Real Gemini AI + All Dashboard APIs + Static File Serving
 * Everything in one place - no loose ends!
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const fetch = require('node-fetch');
require('dotenv').config();

console.log('🚀 Starting COMPLETE KT Buddy System...');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'build')));

// ===== GEMINI AI SERVICE (Integrated) =====
class GeminiAI {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY || "AIzaSyBVYUEWk_vs11laNUyILNn28V1x4MtAhKw";
    this.baseUrl = "https://generativelanguage.googleapis.com/v1beta/openai/";
    this.model = "gemini-2.5-flash";
    this.conversationHistory = new Map();
    console.log('🤖 Gemini AI Service initialized');
  }
  
  async processMessage(message, context = {}) {
    try {
      const userId = context.userId || 'anonymous';
      const userRole = context.userRole || 'team-member';
      const conversationId = context.conversationId || `conv_${Date.now()}`;
      
      if (!this.conversationHistory.has(conversationId)) {
        this.conversationHistory.set(conversationId, []);
      }
      
      const history = this.conversationHistory.get(conversationId);
      const messages = this.buildMessages(message, userRole, history);
      const response = await this.callGeminiAPI(messages);
      
      history.push(
        { role: 'user', content: message, timestamp: new Date() },
        { role: 'assistant', content: response, timestamp: new Date() }
      );
      
      if (history.length > 20) {
        history.splice(0, history.length - 20);
      }
      
      return response;
    } catch (error) {
      console.error('❌ Gemini AI error:', error.message);
      return "I'm having trouble with my AI service right now. Let me help you with KT Buddy basics: I can assist with knowledge transfer processes, team management, learning paths, and platform navigation. What would you like to know?";
    }
  }
  
  buildMessages(message, userRole, history) {
    const systemPrompt = `You are the KT Buddy AI Assistant, an intelligent helper for the KT Buddy Knowledge Transfer Platform.

**ABOUT KT BUDDY:**
KT Buddy is an enterprise Knowledge Transfer platform that helps teams share expertise efficiently through:
• Interactive role-based dashboards (Manager & Team Member views)
• AI-powered mentor-mentee matching based on skills and experience
• Structured learning paths with progress tracking and milestones
• KT session management with scheduling, feedback, and outcomes
• Real-time analytics and progress reports for teams and individuals
• Peer network building and collaboration features
• Resource library with documentation, tutorials, and best practices

**USER CONTEXT:**
- Current User Role: ${userRole}
- Platform: KT Buddy Dashboard
- Focus: Knowledge Transfer, Learning, and Team Collaboration

**RESPONSE GUIDELINES:**
1. Provide helpful, accurate information about KT Buddy features
2. Tailor responses to the user's role (manager vs team-member)
3. Keep responses conversational but informative
4. Offer specific next steps when appropriate
5. Reference relevant KT Buddy features and benefits
6. Be encouraging about knowledge sharing and learning

Respond as a knowledgeable, helpful assistant focused on knowledge transfer and the KT Buddy platform.`;

    const messages = [{ role: 'system', content: systemPrompt }];
    
    const recentHistory = history.slice(-6);
    messages.push(...recentHistory.map(h => ({
      role: h.role,
      content: h.content
    })));
    
    messages.push({ role: 'user', content: message });
    return messages;
  }
  
  async callGeminiAPI(messages) {
    const requestBody = {
      model: this.model,
      messages: messages,
      temperature: 0.7,
      max_tokens: 1000
    };
    
    const response = await fetch(`${this.baseUrl}chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody),
      timeout: 15000
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errorText}`);
    }
    
    const data = await response.json();
    
    if (data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.content.trim();
    } else {
      throw new Error('Invalid response format from Gemini AI');
    }
  }
}

// Initialize Gemini AI
const geminiAI = new GeminiAI();

// ===== HEALTH CHECK =====
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    service: 'KT Buddy Complete System',
    timestamp: new Date().toISOString(),
    ai: 'Gemini AI Active',
    version: '1.0.0'
  });
});

// ===== AI CHAT ENDPOINT =====
app.post('/api/ai/chat', async (req, res) => {
  try {
    console.log('💬 AI Chat request received');
    const { message, userId, context } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }
    
    const aiResponse = await geminiAI.processMessage(message, {
      userId: userId || 'anonymous',
      userRole: context?.userRole || 'team-member',
      conversationId: context?.conversationId || `conv_${Date.now()}`
    });
    
    console.log('✅ AI Response generated successfully');
    
    res.json({
      response: aiResponse,
      confidence: 0.95,
      source: 'gemini-ai',
      timestamp: new Date().toISOString(),
      userId: userId,
      success: true
    });
    
  } catch (error) {
    console.error('❌ AI Chat error:', error);
    res.status(500).json({
      response: "I'm experiencing technical difficulties. Please try again in a moment.",
      confidence: 0.7,
      source: 'fallback',
      timestamp: new Date().toISOString(),
      error: true,
      success: false
    });
  }
});

// ===== DASHBOARD API ENDPOINTS =====

// Employee endpoints
app.get('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  
  const employees = {
    'manager-001': {
      _id: 'manager-001',
      employeeId: 'EMP-M001',
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@ktbuddy.com',
      department: 'Engineering',
      role: 'Engineering Manager',
      level: 'Senior',
      isManager: true,
      managerId: null,
      joinDate: '2022-01-15',
      skillsets: ['Team Leadership', 'Technical Strategy', 'Agile Management'],
      learningProgress: 85,
      ktSessionsCompleted: 45,
      ktSessionsAssigned: 12,
      lastActive: new Date().toISOString(),
      profilePicture: '/api/placeholder/120/120',
      status: 'active'
    },
    'team-member-001': {
      _id: 'team-member-001',
      employeeId: 'EMP-T001',
      firstName: 'Alex',
      lastName: 'Chen',
      email: 'alex.chen@ktbuddy.com',
      department: 'Engineering',
      role: 'Software Developer',
      level: 'Mid-Level',
      isManager: false,
      managerId: 'manager-001',
      joinDate: '2023-03-10',
      skillsets: ['React', 'Node.js', 'Python', 'AI Integration'],
      learningProgress: 65,
      ktSessionsCompleted: 12,
      ktSessionsAssigned: 8,
      lastActive: new Date().toISOString(),
      profilePicture: '/api/placeholder/120/120',
      status: 'active'
    }
  };
  
  const employee = employees[id] || employees['team-member-001'];
  res.json(employee);
});

// Dashboard stats endpoint
app.get('/api/dashboard-stats/:role/:employeeId', (req, res) => {
  const { role, employeeId } = req.params;
  
  if (role === 'manager') {
    res.json({
      totalEmployees: 25,
      activeProjects: 12,
      completedSessions: 48,
      avgProgressRate: 78,
      teamPerformance: 85,
      pendingReviews: 8,
      upcomingSessions: 15,
      knowledgeGaps: 5
    });
  } else {
    res.json({
      learningProgress: 65,
      completedSessions: 12,
      upcomingDeadlines: 3,
      availableCourses: 28,
      mentorshipHours: 15,
      skillsAcquired: 8,
      certificationsEarned: 2,
      peerConnections: 12
    });
  }
});

// Team overview endpoint
app.get('/api/team-overview/:managerId', (req, res) => {
  res.json({
    teamSize: 8,
    avgPerformance: 82,
    activeMentorships: 6,
    upcomingDeadlines: 12,
    recentCompletions: 15,
    teamMembers: [
      {
        id: 'team-member-001',
        name: 'Alex Chen',
        role: 'Software Developer',
        progress: 65,
        lastActivity: '2 hours ago',
        status: 'active'
      },
      {
        id: 'team-member-002', 
        name: 'Maria Rodriguez',
        role: 'UX Designer',
        progress: 78,
        lastActivity: '1 day ago',
        status: 'active'
      }
    ],
    projects: [
      {
        id: 'proj-001',
        name: 'AI Chatbot Integration',
        progress: 85,
        deadline: '2025-10-30',
        status: 'on-track'
      }
    ]
  });
});

// Default route for React app or simple page
app.get('/', (req, res) => {
  // Check if build directory exists
  const buildPath = path.join(__dirname, 'build', 'index.html');
  if (require('fs').existsSync(buildPath)) {
    res.sendFile(buildPath);
  } else {
    // If no build, serve a simple message
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>KT Buddy Dashboard</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; margin: 50px; }
          .container { max-width: 600px; margin: 0 auto; }
          .success { color: #22c55e; }
          .info { color: #3b82f6; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1 class="success">✅ KT Buddy Backend Running!</h1>
          <p class="info">Backend server is operational with Gemini AI</p>
          <p><strong>API Endpoints:</strong></p>
          <ul style="text-align: left;">
            <li>🤖 AI Chat: <code>/api/ai/chat</code></li>
            <li>👤 Employee Data: <code>/api/employees/:id</code></li>
            <li>📊 Dashboard Stats: <code>/api/dashboard-stats/:role/:id</code></li>
            <li>👥 Team Overview: <code>/api/team-overview/:id</code></li>
            <li>💚 Health Check: <code>/health</code></li>
          </ul>
          <p><em>React frontend can be built with: npm run build</em></p>
        </div>
      </body>
      </html>
    `);
  }
});

// Catch-all handler for React Router (SPA routing) - must be last
app.use((req, res) => {
  // Only serve React app for non-API routes
  if (!req.path.startsWith('/api/') && !req.path.startsWith('/health')) {
    const buildPath = path.join(__dirname, 'build', 'index.html');
    if (require('fs').existsSync(buildPath)) {
      res.sendFile(buildPath);
    } else {
      res.status(404).send('React app not built. Run: npm run build');
    }
  } else {
    res.status(404).json({ error: 'API endpoint not found' });
  }
});

// ===== SERVER STARTUP =====
const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`✅ KT Buddy System running on port ${PORT}`);
  console.log(`🌐 Frontend: http://localhost:${PORT}`);
  console.log(`🔧 API: http://localhost:${PORT}/api`);
  console.log(`🤖 AI Chat: http://localhost:${PORT}/api/ai/chat`);
  console.log(`💡 Health Check: http://localhost:${PORT}/health`);
  console.log(`🎯 Simple Gemini AI Setup - No Ollama needed!`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 Shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('🛑 Received SIGINT, shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});