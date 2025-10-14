import React, { useState } from 'react';

interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  description: string;
  lastModified: string;
  size: string;
  content?: string;
}

interface KTVideo {
  id: string;
  title: string;
  description: string;
  url: string;
  duration: string;
  thumbnail: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  githubUrl: string;
  documents: Document[];
  ktVideos: KTVideo[];
  status: string;
}

const TeamMemberResources: React.FC = () => {
  const [selectedProject] = useState<string>('1');
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [showFullDocument, setShowFullDocument] = useState<boolean>(false);
  const [showVideoPlayer, setShowVideoPlayer] = useState<boolean>(false);
  const [selectedVideo, setSelectedVideo] = useState<KTVideo | null>(null);

  const projects: Project[] = [
    {
      id: '1',
      name: 'KT Buddy AI Platform',
      description: 'AI-powered Knowledge Transfer platform for seamless onboarding and mentorship',
      githubUrl: 'https://github.com/apc143/Hackthon',
      status: 'Active',
      documents: [
        {
          id: 'doc1',
          name: 'KT Buddy Architecture',
          type: 'PDF',
          url: '/docs/kt-buddy-architecture.pdf',
          description: 'Technical architecture for AI-powered knowledge transfer system',
          lastModified: '2024-10-14',
          size: '2.4 MB',
          content: `# KT Buddy AI Platform - Technical Architecture

## Overview
The KT Buddy AI Platform is designed to revolutionize knowledge transfer processes within organizations through intelligent automation and comprehensive tracking systems.

## Architecture Components

### Frontend Layer
- Technology Stack: React 18+ with TypeScript
- State Management: React Hooks and Context API
- Styling: Custom CSS with responsive design
- Components: Modular component architecture with reusable UI elements

### Backend Services
- API Server: Express.js with RESTful endpoints
- Database: MongoDB for document storage and user data
- Authentication: JWT-based authentication system
- File Management: Multer for document uploads

### AI Integration
- Chatbot Engine: Custom AI chatbot for real-time assistance
- Document Analysis: AI-powered document summarization
- Learning Recommendations: Machine learning algorithms for personalized learning paths

## Database Schema

### Collections:
1. employees: User profiles, roles, and organizational data
2. organization_hierarchy: Management structure and reporting lines
3. kt_sessions: Knowledge transfer session tracking
4. documents: Project documentation and resources
5. learning_paths: Customized learning journeys

## Security Features
- Role-based access control (RBAC)
- Data encryption at rest and in transit
- Session management and timeout handling
- Audit logging for compliance

## Deployment Strategy
- Containerized deployment using Docker
- CI/CD pipeline with automated testing
- Environment-specific configurations
- Monitoring and logging infrastructure

## Performance Optimization
- Database indexing for fast queries
- Caching layer for frequently accessed data
- Load balancing for high availability
- CDN integration for static assets`
        },
        {
          id: 'doc2',
          name: 'API Documentation',
          type: 'PDF',
          url: '/docs/api-docs.pdf',
          description: 'Complete API endpoints for KT sessions, mentorship, and analytics',
          lastModified: '2024-10-14',
          size: '1.8 MB',
          content: `# KT Buddy API Documentation

## Base URL
http://localhost:5000/api

## Authentication
All API endpoints require authentication via JWT tokens.

### Headers
Authorization: Bearer <jwt_token>
Content-Type: application/json

## Employee Management

### GET /employees
Retrieve all employees in the organization.

Response:
{
  "success": true,
  "data": [
    {
      "_id": "employee_id",
      "name": "John Doe",
      "email": "john.doe@company.com",
      "role": "Software Engineer",
      "department": "Engineering",
      "manager": "manager_id",
      "skills": ["React", "Node.js"],
      "joinDate": "2024-01-15"
    }
  ]
}

### POST /employees
Create a new employee record.

Request Body:
{
  "name": "Jane Smith",
  "email": "jane.smith@company.com",
  "role": "Senior Developer",
  "department": "Engineering",
  "skills": ["Python", "AWS"]
}

## KT Session Management

### GET /kt-sessions
Retrieve knowledge transfer sessions.

Query Parameters:
- employee_id: Filter by employee
- status: Filter by session status
- date_from: Start date filter
- date_to: End date filter

### POST /kt-sessions
Create a new KT session.

Request Body:
{
  "mentor_id": "mentor_employee_id",
  "mentee_id": "mentee_employee_id",
  "topic": "React Components Architecture",
  "scheduled_date": "2024-10-15T10:00:00Z",
  "duration": 60,
  "status": "scheduled"
}

## Analytics Endpoints

### GET /analytics/dashboard
Retrieve dashboard analytics data.

Response:
{
  "totalSessions": 156,
  "completionRate": 89,
  "averageRating": 4.6,
  "monthlyTrends": [...]
}

### GET /analytics/employee/:id
Get individual employee analytics.

## Organization Structure

### GET /organization/hierarchy
Retrieve organizational hierarchy.

### GET /organization/reporting-structure
Get reporting relationships and management structure.

## Error Handling

All endpoints return consistent error responses:

{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input parameters",
    "details": ["Email is required", "Role must be specified"]
  }
}

## Rate Limiting
- 1000 requests per hour per API key
- 10 requests per second burst limit`
        }
      ],
      ktVideos: [
        {
          id: 'video1',
          title: 'KT Buddy Platform Overview',
          description: 'Complete walkthrough of KT Buddy features and capabilities',
          url: 'https://github.com/apc143/KT/blob/main/original-c8638d5e68c3c32112b9f4e65d8ac6a2.mp4',
          duration: '15:30',
          thumbnail: '🎥'
        },
        {
          id: 'video2',
          title: 'Getting Started with KT Sessions',
          description: 'Step-by-step guide to creating and managing knowledge transfer sessions',
          url: 'https://github.com/apc143/KT/blob/main/original-c8638d5e68c3c32112b9f4e65d8ac6a2.mp4',
          duration: '12:45',
          thumbnail: '📚'
        }
      ]
    }
  ];

  const currentProject = projects.find(p => p.id === selectedProject) || projects[0];

  const generateSummary = (doc: Document) => {
    const summaries: { [key: string]: string } = {
      'doc1': 'This document outlines the technical architecture for KT Buddy AI platform, including React frontend, Express.js backend, MongoDB database integration, and AI chatbot implementation. Key features: role-based dashboards, analytics visualization, and real-time knowledge transfer tracking.',
      'doc2': 'Comprehensive API documentation covering employee management, organization hierarchy, KT session tracking, analytics endpoints, and chatbot integration. Built with Express.js and MongoDB, includes authentication and data seeding capabilities.',
    };
    
    return summaries[doc.id] || 'Summary not available for this document.';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return '#10b981';
      case 'In Development': return '#f59e0b';
      case 'Completed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf': return '📄';
      case 'docx': return '📝';
      case 'xlsx': return '📊';
      default: return '📋';
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          Resources
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Access project documents, GitHub repositories, and KT training videos
        </p>
      </div>

      {/* Project Details */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              {currentProject.name}
            </h3>
            <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '12px' }}>
              {currentProject.description}
            </p>
            <span style={{
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '500',
              backgroundColor: getStatusColor(currentProject.status) + '20',
              color: getStatusColor(currentProject.status)
            }}>
              {currentProject.status}
            </span>
          </div>
          <a
            href={currentProject.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              backgroundColor: '#111827',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            🔗 GitHub Repository
          </a>
        </div>
      </div>

      {/* Documents Section */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb',
        marginBottom: '24px'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '20px' }}>
          Project Documents
        </h3>

        <div style={{ display: 'grid', gap: '16px' }}>
          {currentProject.documents.map((doc) => (
            <div
              key={doc.id}
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                <span style={{ fontSize: '24px' }}>{getFileIcon(doc.type)}</span>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: '0 0 4px 0' }}>
                    {doc.name}
                  </h4>
                  <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 8px 0' }}>
                    {doc.description}
                  </p>
                  <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#9ca3af' }}>
                    <span>Type: {doc.type}</span>
                    <span>Size: {doc.size}</span>
                    <span>Modified: {doc.lastModified}</span>
                  </div>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => {
                    setSelectedDocument(doc);
                    setShowFullDocument(true);
                  }}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  👁️ View
                </button>
                <button
                  onClick={() => {
                    setSelectedDocument(doc);
                    setShowSummary(true);
                  }}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#7c3aed',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  📋 Summarize
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KT Videos Section */}
      {currentProject.ktVideos.length > 0 && (
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '20px' }}>
            KT Training Videos
          </h3>

          <div style={{ display: 'grid', gap: '16px' }}>
            {currentProject.ktVideos.map((video) => (
              <div
                key={video.id}
                style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                  <span style={{ fontSize: '24px' }}>{video.thumbnail}</span>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: '0 0 4px 0' }}>
                      {video.title}
                    </h4>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 8px 0' }}>
                      {video.description}
                    </p>
                    <div style={{ fontSize: '12px', color: '#9ca3af' }}>
                      <span>Duration: {video.duration}</span>
                    </div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => {
                      setSelectedVideo(video);
                      setShowVideoPlayer(true);
                    }}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}
                  >
                    ▶️ Play Video
                  </button>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '8px 16px',
                      backgroundColor: '#6b7280',
                      color: 'white',
                      textDecoration: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}
                  >
                    🔗 Open Link
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full Document Viewer */}
      {showFullDocument && selectedDocument && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            width: '95vw',
            height: '95vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '16px 24px',
              borderBottom: '1px solid #e5e7eb',
              backgroundColor: '#f9fafb'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
                {selectedDocument.name}
              </h3>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <button
                  onClick={() => {
                    setShowSummary(true);
                  }}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#7c3aed',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  🤖 AI Summarize
                </button>
                <button
                  onClick={() => setShowFullDocument(false)}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    fontSize: '24px',
                    cursor: 'pointer',
                    color: '#6b7280'
                  }}
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div style={{
              flex: 1,
              padding: '24px',
              overflow: 'auto',
              backgroundColor: 'white'
            }}>
              <pre style={{
                whiteSpace: 'pre-wrap',
                fontSize: '14px',
                lineHeight: '1.6',
                color: '#374151',
                margin: 0,
                fontFamily: 'system-ui, -apple-system, sans-serif'
              }}>
                {selectedDocument.content}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {showVideoPlayer && selectedVideo && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            maxWidth: '800px',
            width: '90%'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: 0 }}>
                {selectedVideo.title}
              </h3>
              <button
                onClick={() => setShowVideoPlayer(false)}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#6b7280'
                }}
              >
                ✕
              </button>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '12px' }}>
                {selectedVideo.description}
              </p>
              <div style={{ fontSize: '12px', color: '#9ca3af' }}>
                Duration: {selectedVideo.duration}
              </div>
            </div>

            <div style={{
              backgroundColor: '#f3f4f6',
              borderRadius: '8px',
              padding: '40px',
              textAlign: 'center',
              border: '2px dashed #d1d5db'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎥</div>
              <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
                KT Training Video
              </h4>
              <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
                Click the link below to view the training video on GitHub
              </p>
              <a
                href={selectedVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '12px 24px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '500'
                }}
              >
                ▶️ Watch Video on GitHub
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Summary Modal */}
      {showSummary && selectedDocument && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            maxWidth: '600px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: 0 }}>
                AI Document Summary
              </h3>
              <button
                onClick={() => setShowSummary(false)}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#6b7280'
                }}
              >
                ✕
              </button>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
                {selectedDocument.name}
              </h4>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>
                {selectedDocument.description}
              </p>
            </div>

            <div style={{
              backgroundColor: '#f9fafb',
              borderRadius: '8px',
              padding: '16px',
              border: '1px solid #e5e7eb'
            }}>
              <h5 style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                🤖 AI-Generated Summary:
              </h5>
              <p style={{ fontSize: '14px', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>
                {generateSummary(selectedDocument)}
              </p>
            </div>

            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button
                onClick={() => setShowSummary(false)}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowSummary(false);
                  setShowFullDocument(true);
                }}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#7c3aed',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                📄 View Full Document
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamMemberResources;