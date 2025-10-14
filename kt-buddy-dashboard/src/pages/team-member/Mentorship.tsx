import React from 'react';

const Mentorship: React.FC = () => {
  const mentors = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Senior Engineering Manager',
      department: 'Engineering',
      experience: '8 years',
      specialties: ['React', 'System Design', 'Team Leadership'],
      availability: 'Available',
      rating: 4.9,
      mentees: 12,
      avatar: 'SJ'
    },
    {
      id: 2,
      name: 'Michael Chen',
      title: 'Principal Frontend Architect',
      department: 'Engineering',
      experience: '10 years',
      specialties: ['Frontend Architecture', 'Performance', 'Mentoring'],
      availability: 'Limited',
      rating: 4.8,
      mentees: 8,
      avatar: 'MC'
    }
  ];

  const mentorshipSessions = [
    {
      id: 1,
      mentor: 'Sarah Johnson',
      topic: 'Career Growth Planning',
      date: 'Today 3:00 PM',
      duration: '45 mins',
      status: 'Upcoming'
    },
    {
      id: 2,
      mentor: 'Michael Chen',
      topic: 'Code Review Best Practices',
      date: 'Yesterday 2:00 PM',
      duration: '30 mins',
      status: 'Completed'
    },
    {
      id: 3,
      mentor: 'Sarah Johnson',
      topic: 'Technical Interview Prep',
      date: 'Dec 15, 4:00 PM',
      duration: '60 mins',
      status: 'Scheduled'
    }
  ];

  const goals = [
    {
      id: 1,
      title: 'Improve System Design Skills',
      progress: 65,
      mentor: 'Sarah Johnson',
      deadline: 'End of Q1',
      status: 'In Progress'
    },
    {
      id: 2,
      title: 'Learn Advanced React Patterns',
      progress: 85,
      mentor: 'Michael Chen',
      deadline: 'End of Month',
      status: 'Nearly Complete'
    },
    {
      id: 3,
      title: 'Leadership & Communication',
      progress: 40,
      mentor: 'Sarah Johnson',
      deadline: 'End of Q2',
      status: 'In Progress'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Upcoming': return '#3b82f6';
      case 'Completed': return '#10b981';
      case 'Scheduled': return '#f59e0b';
      case 'In Progress': return '#6366f1';
      case 'Nearly Complete': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Available': return '#10b981';
      case 'Limited': return '#f59e0b';
      case 'Busy': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          Mentorship
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Connect with mentors and track your professional development
        </p>
      </div>

      {/* Quick Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#7c3aed', marginBottom: '8px' }}>
            2
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Active Mentors</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#10b981', marginBottom: '8px' }}>
            18
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Sessions Completed</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#f59e0b', marginBottom: '8px' }}>
            3
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Active Goals</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        {/* My Mentors */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
              My Mentors
            </h3>
            <button style={{
              padding: '8px 16px',
              backgroundColor: '#7c3aed',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}>
              Find Mentor
            </button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {mentors.map((mentor) => (
              <div
                key={mentor.id}
                style={{
                  padding: '16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: '#7c3aed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    {mentor.avatar}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
                      {mentor.name}
                    </h4>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                      {mentor.title}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: getAvailabilityColor(mentor.availability)
                      }}
                    ></span>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>{mentor.availability}</span>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  {mentor.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      style={{
                        padding: '2px 6px',
                        backgroundColor: '#f3f4f6',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: '#4b5563'
                      }}
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>
                    ⭐ {mentor.rating} • {mentor.mentees} mentees • {mentor.experience}
                  </span>
                  <button style={{
                    padding: '6px 12px',
                    backgroundColor: '#f3f4f6',
                    color: '#374151',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}>
                    Schedule Session
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
            Mentorship Sessions
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {mentorshipSessions.map((session) => (
              <div
                key={session.id}
                style={{
                  padding: '12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#111827', margin: 0 }}>
                    {session.topic}
                  </h4>
                  <span
                    style={{
                      padding: '2px 6px',
                      borderRadius: '8px',
                      fontSize: '10px',
                      fontWeight: '500',
                      backgroundColor: getStatusColor(session.status) + '20',
                      color: getStatusColor(session.status)
                    }}
                  >
                    {session.status}
                  </span>
                </div>
                <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 4px 0' }}>
                  with {session.mentor}
                </p>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  📅 {session.date} • ⏱️ {session.duration}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Development Goals */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
            Development Goals
          </h3>
          <button style={{
            padding: '8px 16px',
            backgroundColor: '#7c3aed',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}>
            Add Goal
          </button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {goals.map((goal) => (
            <div
              key={goal.id}
              style={{
                padding: '16px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: 0 }}>
                  {goal.title}
                </h4>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: '500',
                    backgroundColor: getStatusColor(goal.status) + '20',
                    color: getStatusColor(goal.status)
                  }}
                >
                  {goal.status}
                </span>
              </div>
              
              <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '12px' }}>
                Mentor: {goal.mentor}
              </p>
              
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>Progress</span>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: '#111827' }}>{goal.progress}%</span>
                </div>
                <div style={{
                  height: '6px',
                  backgroundColor: '#f3f4f6',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${goal.progress}%`,
                    height: '100%',
                    backgroundColor: '#7c3aed',
                    transition: 'width 0.3s ease'
                  }}></div>
                </div>
              </div>
              
              <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>
                Target: {goal.deadline}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Mentorship;