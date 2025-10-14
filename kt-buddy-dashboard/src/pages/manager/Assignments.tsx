import React from 'react';

const Assignments: React.FC = () => {
  const assignments = [
    {
      id: 1,
      title: 'React Component Architecture Review',
      assignedTo: 'Alex Rodriguez',
      assignedBy: 'Michael Chen',
      category: 'Code Review',
      priority: 'High',
      dueDate: '2024-10-20',
      status: 'In Progress',
      progress: 65,
      estimatedHours: 8,
      actualHours: 5.5,
      description: 'Review and provide feedback on the new component architecture proposal'
    },
    {
      id: 2,
      title: 'Mobile App Testing Session',
      assignedTo: 'Emma Thompson',
      assignedBy: 'Sarah Johnson',
      category: 'Testing',
      priority: 'Medium',
      dueDate: '2024-10-18',
      status: 'Pending',
      progress: 0,
      estimatedHours: 6,
      actualHours: 0,
      description: 'Conduct comprehensive testing of the new mobile application features'
    },
    {
      id: 3,
      title: 'Database Optimization Workshop',
      assignedTo: 'James Wilson',
      assignedBy: 'Lisa Wang',
      category: 'Learning',
      priority: 'Low',
      dueDate: '2024-10-25',
      status: 'Completed',
      progress: 100,
      estimatedHours: 12,
      actualHours: 10,
      description: 'Attend and complete the database optimization workshop and apply learnings'
    }
  ];

  const ktSessions = [
    {
      id: 1,
      title: 'Advanced React Patterns',
      mentor: 'Michael Chen',
      attendees: ['Alex Rodriguez', 'Maria Garcia', 'James Wilson'],
      scheduledDate: '2024-10-16',
      duration: '2 hours',
      status: 'Scheduled',
      location: 'Conference Room A'
    },
    {
      id: 2,
      title: 'System Design Principles',
      mentor: 'Sarah Johnson',
      attendees: ['Emma Thompson', 'David Kim'],
      scheduledDate: '2024-10-17',
      duration: '1.5 hours',
      status: 'Scheduled',
      location: 'Virtual - Zoom'
    },
    {
      id: 3,
      title: 'Code Review Best Practices',
      mentor: 'Lisa Wang',
      attendees: ['Alex Rodriguez', 'Emma Thompson', 'James Wilson', 'Maria Garcia'],
      scheduledDate: '2024-10-14',
      duration: '1 hour',
      status: 'Completed',
      location: 'Conference Room B'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return '#10b981';
      case 'In Progress': return '#3b82f6';
      case 'Pending': return '#f59e0b';
      case 'Scheduled': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return '#ef4444';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Code Review': return '👨‍💻';
      case 'Testing': return '🧪';
      case 'Learning': return '📚';
      case 'Documentation': return '📝';
      default: return '📋';
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          Assignments
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Manage task assignments and KT sessions for your team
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
            12
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Active Assignments</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#3b82f6', marginBottom: '8px' }}>
            5
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Upcoming KT Sessions</p>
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
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Pending Reviews</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#10b981', marginBottom: '8px' }}>
            89%
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Completion Rate</p>
        </div>
      </div>

      {/* Assignments Table */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
            Current Assignments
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
            Create Assignment
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Assignment
                </th>
                <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Assigned To
                </th>
                <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Category
                </th>
                <th style={{ textAlign: 'center', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Priority
                </th>
                <th style={{ textAlign: 'center', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Progress
                </th>
                <th style={{ textAlign: 'center', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Due Date
                </th>
                <th style={{ textAlign: 'center', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Status
                </th>
                <th style={{ textAlign: 'center', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((assignment) => (
                <tr key={assignment.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '16px 8px' }}>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
                        {assignment.title}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {assignment.description}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 8px' }}>
                    <div>
                      <div style={{ fontSize: '14px', color: '#111827' }}>{assignment.assignedTo}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>by {assignment.assignedBy}</div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '16px' }}>{getCategoryIcon(assignment.category)}</span>
                      <span style={{ fontSize: '14px', color: '#374151' }}>{assignment.category}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 8px', textAlign: 'center' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      backgroundColor: getPriorityColor(assignment.priority) + '20',
                      color: getPriorityColor(assignment.priority)
                    }}>
                      {assignment.priority}
                    </span>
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
                          width: `${assignment.progress}%`,
                          height: '100%',
                          backgroundColor: getStatusColor(assignment.status),
                          transition: 'width 0.3s ease'
                        }}></div>
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: getStatusColor(assignment.status) }}>
                        {assignment.progress}%
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 8px', textAlign: 'center' }}>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>{assignment.dueDate}</span>
                  </td>
                  <td style={{ padding: '16px 8px', textAlign: 'center' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      backgroundColor: getStatusColor(assignment.status) + '20',
                      color: getStatusColor(assignment.status)
                    }}>
                      {assignment.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 8px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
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
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* KT Sessions */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
            Knowledge Transfer Sessions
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
            Schedule Session
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {ktSessions.map((session) => (
            <div
              key={session.id}
              style={{
                padding: '16px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: 0 }}>
                  {session.title}
                </h4>
                <span style={{
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '500',
                  backgroundColor: getStatusColor(session.status) + '20',
                  color: getStatusColor(session.status)
                }}>
                  {session.status}
                </span>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>
                  👨‍🏫 Mentor: {session.mentor}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>
                  📅 {session.scheduledDate} • ⏱️ {session.duration}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>
                  📍 {session.location}
                </div>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <div style={{ fontSize: '14px', fontWeight: '500', color: '#111827', marginBottom: '6px' }}>
                  Attendees ({session.attendees.length}):
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  {session.attendees.join(', ')}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{
                  padding: '6px 12px',
                  backgroundColor: '#7c3aed',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}>
                  View Details
                </button>
                <button style={{
                  padding: '6px 12px',
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}>
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Assignments;