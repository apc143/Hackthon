import React from 'react';

const PeerNetwork: React.FC = () => {
  const peers = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Senior Frontend Developer',
      department: 'Engineering',
      skills: ['React', 'Vue.js', 'TypeScript'],
      availability: 'Available',
      rating: 4.8,
      sessions: 23,
      avatar: 'SC'
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'Full Stack Developer',
      department: 'Engineering',
      skills: ['Node.js', 'Python', 'AWS'],
      availability: 'Busy',
      rating: 4.6,
      sessions: 18,
      avatar: 'MR'
    },
    {
      id: 3,
      name: 'Emily Johnson',
      role: 'UX Designer',
      department: 'Design',
      skills: ['Figma', 'User Research', 'Prototyping'],
      availability: 'Available',
      rating: 4.9,
      sessions: 31,
      avatar: 'EJ'
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'DevOps Engineer',
      department: 'Infrastructure',
      skills: ['Docker', 'Kubernetes', 'CI/CD'],
      availability: 'Available',
      rating: 4.7,
      sessions: 15,
      avatar: 'DK'
    }
  ];

  const studyGroups = [
    {
      id: 1,
      name: 'React Advanced Patterns',
      members: 8,
      nextSession: 'Tomorrow 2:00 PM',
      topic: 'Custom Hooks & Context API',
      difficulty: 'Advanced'
    },
    {
      id: 2,
      name: 'System Design Study Group',
      members: 12,
      nextSession: 'Friday 4:00 PM',
      topic: 'Microservices Architecture',
      difficulty: 'Expert'
    },
    {
      id: 3,
      name: 'JavaScript Fundamentals',
      members: 15,
      nextSession: 'Monday 10:00 AM',
      topic: 'Async/Await & Promises',
      difficulty: 'Intermediate'
    }
  ];

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Available': return '#10b981';
      case 'Busy': return '#f59e0b';
      case 'Offline': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return '#10b981';
      case 'Intermediate': return '#f59e0b';
      case 'Advanced': return '#f97316';
      case 'Expert': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          Peer Network
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Connect with colleagues, join study groups, and learn together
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
            47
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Peer Connections</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#10b981', marginBottom: '8px' }}>
            12
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Study Groups</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#f59e0b', marginBottom: '8px' }}>
            34
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Collaboration Sessions</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Peer Network */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
              Available Peers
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
              Find Peers
            </button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {peers.map((peer) => (
              <div
                key={peer.id}
                style={{
                  padding: '16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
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
                    {peer.avatar}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
                      {peer.name}
                    </h4>
                    <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 8px 0' }}>
                      {peer.role} • {peer.department}
                    </p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {peer.skills.map((skill, index) => (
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
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: getAvailabilityColor(peer.availability)
                      }}
                    ></span>
                    <span style={{ fontSize: '14px', color: '#6b7280' }}>{peer.availability}</span>
                  </div>
                  <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>
                    ⭐ {peer.rating} • {peer.sessions} sessions
                  </div>
                  <button style={{
                    padding: '6px 12px',
                    backgroundColor: '#f3f4f6',
                    color: '#374151',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}>
                    Connect
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Study Groups */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
              Study Groups
            </h3>
            <button style={{
              padding: '6px 12px',
              backgroundColor: '#f3f4f6',
              color: '#374151',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12px',
              cursor: 'pointer'
            }}>
              Create Group
            </button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {studyGroups.map((group) => (
              <div
                key={group.id}
                style={{
                  padding: '16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              >
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
                  {group.name}
                </h4>
                <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                  {group.topic}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>
                    👥 {group.members} members
                  </span>
                  <span
                    style={{
                      padding: '2px 6px',
                      borderRadius: '8px',
                      fontSize: '10px',
                      fontWeight: '500',
                      backgroundColor: getDifficultyColor(group.difficulty) + '20',
                      color: getDifficultyColor(group.difficulty)
                    }}
                  >
                    {group.difficulty}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '12px' }}>
                  📅 {group.nextSession}
                </div>
                <button style={{
                  width: '100%',
                  padding: '8px',
                  backgroundColor: '#7c3aed',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}>
                  Join Group
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeerNetwork;