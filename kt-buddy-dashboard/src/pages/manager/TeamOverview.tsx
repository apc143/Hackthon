import React from 'react';

const TeamOverview: React.FC = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Alex Rodriguez',
      role: 'Frontend Developer',
      department: 'Engineering',
      progress: 88,
      status: 'Active',
      lastActive: '2 hours ago',
      currentProjects: ['Dashboard Redesign', 'Mobile App'],
      skills: ['React', 'TypeScript', 'CSS'],
      avatar: 'AR'
    },
    {
      id: 2,
      name: 'Emma Thompson',
      role: 'UX/UI Designer',
      department: 'Design',
      progress: 92,
      status: 'Active',
      lastActive: '30 minutes ago',
      currentProjects: ['User Research', 'Design System'],
      skills: ['Figma', 'User Research', 'Prototyping'],
      avatar: 'ET'
    },
    {
      id: 3,
      name: 'James Wilson',
      role: 'Frontend Engineer',
      department: 'Engineering',
      progress: 75,
      status: 'Active',
      lastActive: '1 hour ago',
      currentProjects: ['Component Library'],
      skills: ['Vue.js', 'JavaScript', 'Testing'],
      avatar: 'JW'
    },
    {
      id: 4,
      name: 'Maria Garcia',
      role: 'Junior Developer',
      department: 'Engineering',
      progress: 65,
      status: 'Learning',
      lastActive: '4 hours ago',
      currentProjects: ['Bug Fixes', 'Learning Tasks'],
      skills: ['HTML', 'CSS', 'JavaScript'],
      avatar: 'MG'
    }
  ];

  const teamStats = {
    totalMembers: 6,
    activeMembers: 5,
    avgProgress: 80,
    projectsInProgress: 8,
    upcomingSessions: 12
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return '#10b981';
      case 'Learning': return '#f59e0b';
      case 'Inactive': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return '#10b981';
    if (progress >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          Team Overview
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Monitor your team's progress, performance, and development
        </p>
      </div>

      {/* Team Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#7c3aed', marginBottom: '8px' }}>
            {teamStats.totalMembers}
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Total Team Members</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#10b981', marginBottom: '8px' }}>
            {teamStats.activeMembers}
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Active Members</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#f59e0b', marginBottom: '8px' }}>
            {teamStats.avgProgress}%
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Average Progress</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#ef4444', marginBottom: '8px' }}>
            {teamStats.projectsInProgress}
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Projects in Progress</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#3b82f6', marginBottom: '8px' }}>
            {teamStats.upcomingSessions}
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Upcoming KT Sessions</p>
        </div>
      </div>

      {/* Team Members Table */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
            Team Members
          </h3>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{
              padding: '8px 16px',
              backgroundColor: '#f3f4f6',
              color: '#374151',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}>
              Export Report
            </button>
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
              Schedule 1:1
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Team Member
                </th>
                <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Role
                </th>
                <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Progress
                </th>
                <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Status
                </th>
                <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Current Projects
                </th>
                <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Last Active
                </th>
                <th style={{ textAlign: 'center', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member) => (
                <tr key={member.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '16px 8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#7c3aed',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: '600',
                        fontSize: '12px'
                      }}>
                        {member.avatar}
                      </div>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
                          {member.name}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {member.department}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 8px' }}>
                    <span style={{ fontSize: '14px', color: '#374151' }}>{member.role}</span>
                  </td>
                  <td style={{ padding: '16px 8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '60px',
                        height: '6px',
                        backgroundColor: '#f3f4f6',
                        borderRadius: '3px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${member.progress}%`,
                          height: '100%',
                          backgroundColor: getProgressColor(member.progress),
                          transition: 'width 0.3s ease'
                        }}></div>
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: getProgressColor(member.progress) }}>
                        {member.progress}%
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 8px' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      backgroundColor: getStatusColor(member.status) + '20',
                      color: getStatusColor(member.status)
                    }}>
                      {member.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 8px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      {member.currentProjects.map((project, index) => (
                        <span key={index} style={{ fontSize: '12px', color: '#6b7280' }}>
                          • {project}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td style={{ padding: '16px 8px' }}>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>{member.lastActive}</span>
                  </td>
                  <td style={{ padding: '16px 8px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                      <button style={{
                        padding: '4px 8px',
                        backgroundColor: '#f3f4f6',
                        color: '#374151',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}>
                        View
                      </button>
                      <button style={{
                        padding: '4px 8px',
                        backgroundColor: '#7c3aed',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}>
                        Mentor
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeamOverview;