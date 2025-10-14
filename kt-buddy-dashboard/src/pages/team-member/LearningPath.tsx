import React from 'react';

const LearningPath: React.FC = () => {
  const learningModules = [
    {
      id: 1,
      title: "React Fundamentals",
      description: "Master the core concepts of React including components, props, and state",
      progress: 85,
      duration: "4 weeks",
      difficulty: "Beginner",
      status: "In Progress",
      skills: ["React", "JSX", "Components", "Props"]
    },
    {
      id: 2,
      title: "Advanced TypeScript",
      description: "Deep dive into TypeScript advanced features and patterns",
      progress: 60,
      duration: "6 weeks",
      difficulty: "Advanced",
      status: "In Progress",
      skills: ["TypeScript", "Generics", "Decorators", "Advanced Types"]
    },
    {
      id: 3,
      title: "Node.js Backend Development",
      description: "Build scalable backend applications with Node.js and Express",
      progress: 0,
      duration: "8 weeks",
      difficulty: "Intermediate",
      status: "Not Started",
      skills: ["Node.js", "Express", "MongoDB", "RESTful APIs"]
    },
    {
      id: 4,
      title: "System Design Principles",
      description: "Learn how to design scalable and maintainable systems",
      progress: 0,
      duration: "10 weeks",
      difficulty: "Advanced",
      status: "Locked",
      skills: ["Architecture", "Scalability", "Microservices", "Database Design"]
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return '#10b981';
      case 'Intermediate': return '#f59e0b';
      case 'Advanced': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return '#3b82f6';
      case 'Not Started': return '#6b7280';
      case 'Locked': return '#9ca3af';
      case 'Completed': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          Learning Path
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Structured learning journey tailored to your role and career goals
        </p>
      </div>

      {/* Progress Overview */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', color: '#111827' }}>
          Overall Progress
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ flex: 1 }}>
            <div style={{
              height: '8px',
              backgroundColor: '#f3f4f6',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: '36%',
                height: '100%',
                backgroundColor: '#7c3aed',
                transition: 'width 0.3s ease'
              }}></div>
            </div>
          </div>
          <span style={{ fontSize: '14px', fontWeight: '600', color: '#7c3aed' }}>36% Complete</span>
        </div>
        <div style={{ display: 'flex', gap: '32px', marginTop: '16px' }}>
          <div>
            <span style={{ fontSize: '24px', fontWeight: '700', color: '#111827' }}>2</span>
            <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>In Progress</p>
          </div>
          <div>
            <span style={{ fontSize: '24px', fontWeight: '700', color: '#111827' }}>1</span>
            <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Not Started</p>
          </div>
          <div>
            <span style={{ fontSize: '24px', fontWeight: '700', color: '#111827' }}>0</span>
            <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Completed</p>
          </div>
        </div>
      </div>

      {/* Learning Modules */}
      <div style={{ display: 'grid', gap: '16px' }}>
        {learningModules.map((module) => (
          <div
            key={module.id}
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #e5e7eb',
              opacity: module.status === 'Locked' ? 0.6 : 1
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
                  {module.title}
                </h4>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '16px' }}>
                  {module.description}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span
                  style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    backgroundColor: getDifficultyColor(module.difficulty) + '20',
                    color: getDifficultyColor(module.difficulty)
                  }}
                >
                  {module.difficulty}
                </span>
                <span
                  style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    backgroundColor: getStatusColor(module.status) + '20',
                    color: getStatusColor(module.status)
                  }}
                >
                  {module.status}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            {module.status !== 'Locked' && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#6b7280' }}>Progress</span>
                  <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>{module.progress}%</span>
                </div>
                <div style={{
                  height: '6px',
                  backgroundColor: '#f3f4f6',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${module.progress}%`,
                    height: '100%',
                    backgroundColor: '#7c3aed',
                    transition: 'width 0.3s ease'
                  }}></div>
                </div>
              </div>
            )}

            {/* Module Details */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 4px 0' }}>Duration: {module.duration}</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {module.skills.map((skill, index) => (
                    <span
                      key={index}
                      style={{
                        padding: '2px 8px',
                        backgroundColor: '#f3f4f6',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: '#4b5563'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <button
                style={{
                  padding: '8px 16px',
                  backgroundColor: module.status === 'Locked' ? '#d1d5db' : '#7c3aed',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: module.status === 'Locked' ? 'not-allowed' : 'pointer'
                }}
                disabled={module.status === 'Locked'}
              >
                {module.status === 'Not Started' ? 'Start Learning' : 
                 module.status === 'In Progress' ? 'Continue' : 
                 module.status === 'Locked' ? 'Locked' : 'Review'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearningPath;