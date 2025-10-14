import React from 'react';

const ProjectDetails: React.FC = () => {
  const projects = [
    {
      id: 1,
      name: 'E-commerce Platform Redesign',
      description: 'Complete overhaul of the user interface and user experience',
      status: 'In Progress',
      progress: 75,
      priority: 'High',
      startDate: '2024-10-01',
      endDate: '2024-12-15',
      teamMembers: [
        { name: 'Alex Rodriguez', role: 'Frontend Lead', avatar: 'AR' },
        { name: 'Emma Thompson', role: 'UX Designer', avatar: 'ET' },
        { name: 'James Wilson', role: 'Frontend Dev', avatar: 'JW' }
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
      milestones: [
        { title: 'Design System Complete', date: '2024-11-01', status: 'Completed' },
        { title: 'Component Library', date: '2024-11-15', status: 'In Progress' },
        { title: 'Testing & QA', date: '2024-12-01', status: 'Pending' },
        { title: 'Deployment', date: '2024-12-15', status: 'Pending' }
      ]
    },
    {
      id: 2,
      name: 'Mobile App Development',
      description: 'Native mobile application for iOS and Android platforms',
      status: 'Planning',
      progress: 25,
      priority: 'Medium',
      startDate: '2024-11-01',
      endDate: '2025-02-28',
      teamMembers: [
        { name: 'Maria Garcia', role: 'Mobile Dev', avatar: 'MG' },
        { name: 'David Kim', role: 'Backend Dev', avatar: 'DK' }
      ],
      technologies: ['React Native', 'TypeScript', 'GraphQL', 'PostgreSQL'],
      milestones: [
        { title: 'Requirements Analysis', date: '2024-11-15', status: 'In Progress' },
        { title: 'Prototype Development', date: '2024-12-15', status: 'Pending' },
        { title: 'Beta Testing', date: '2025-01-30', status: 'Pending' },
        { title: 'App Store Release', date: '2025-02-28', status: 'Pending' }
      ]
    },
    {
      id: 3,
      name: 'API Integration Platform',
      description: 'Unified platform for managing third-party API integrations',
      status: 'Completed',
      progress: 100,
      priority: 'Low',
      startDate: '2024-08-01',
      endDate: '2024-10-01',
      teamMembers: [
        { name: 'Lisa Wang', role: 'Backend Lead', avatar: 'LW' },
        { name: 'Michael Chen', role: 'DevOps', avatar: 'MC' }
      ],
      technologies: ['Node.js', 'Express', 'MongoDB', 'Docker'],
      milestones: [
        { title: 'API Design', date: '2024-08-15', status: 'Completed' },
        { title: 'Development', date: '2024-09-15', status: 'Completed' },
        { title: 'Testing', date: '2024-09-25', status: 'Completed' },
        { title: 'Production Deploy', date: '2024-10-01', status: 'Completed' }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return '#10b981';
      case 'In Progress': return '#3b82f6';
      case 'Planning': return '#f59e0b';
      case 'On Hold': return '#ef4444';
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

  const getMilestoneColor = (status: string) => {
    switch (status) {
      case 'Completed': return '#10b981';
      case 'In Progress': return '#3b82f6';
      case 'Pending': return '#6b7280';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          Project Details
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Manage and track all project progress, milestones, and team assignments
        </p>
      </div>

      {/* Project Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#7c3aed', marginBottom: '8px' }}>
            3
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Total Projects</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#3b82f6', marginBottom: '8px' }}>
            1
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>In Progress</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#10b981', marginBottom: '8px' }}>
            1
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Completed</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#f59e0b', marginBottom: '8px' }}>
            67%
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Average Progress</p>
        </div>
      </div>

      {/* Projects List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {projects.map((project) => (
          <div
            key={project.id}
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
              border: '1px solid #e5e7eb'
            }}
          >
            {/* Project Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
                  {project.name}
                </h3>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '12px' }}>
                  {project.description}
                </p>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      backgroundColor: getStatusColor(project.status) + '20',
                      color: getStatusColor(project.status)
                    }}
                  >
                    {project.status}
                  </span>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      backgroundColor: getPriorityColor(project.priority) + '20',
                      color: getPriorityColor(project.priority)
                    }}
                  >
                    {project.priority} Priority
                  </span>
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>
                    📅 {project.startDate} - {project.endDate}
                  </span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: getStatusColor(project.status), marginBottom: '4px' }}>
                  {project.progress}%
                </div>
                <div style={{
                  width: '100px',
                  height: '8px',
                  backgroundColor: '#f3f4f6',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${project.progress}%`,
                    height: '100%',
                    backgroundColor: getStatusColor(project.status),
                    transition: 'width 0.3s ease'
                  }}></div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
              {/* Team Members */}
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
                  Team Members
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {project.teamMembers.map((member, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: '#7c3aed',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: '600',
                        fontSize: '10px'
                      }}>
                        {member.avatar}
                      </div>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: '500', color: '#111827' }}>
                          {member.name}
                        </div>
                        <div style={{ fontSize: '10px', color: '#6b7280' }}>
                          {member.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
                  Technologies
                </h4>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      style={{
                        padding: '4px 8px',
                        backgroundColor: '#f3f4f6',
                        borderRadius: '8px',
                        fontSize: '11px',
                        color: '#4b5563',
                        fontWeight: '500'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Milestones */}
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
                  Milestones
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {project.milestones.map((milestone, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          backgroundColor: getMilestoneColor(milestone.status)
                        }}
                      ></div>
                      <div>
                        <div style={{ fontSize: '11px', fontWeight: '500', color: '#111827' }}>
                          {milestone.title}
                        </div>
                        <div style={{ fontSize: '10px', color: '#6b7280' }}>
                          {milestone.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Actions */}
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #f3f4f6' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{
                  padding: '6px 12px',
                  backgroundColor: '#7c3aed',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}>
                  View Details
                </button>
                <button style={{
                  padding: '6px 12px',
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}>
                  Edit Project
                </button>
                <button style={{
                  padding: '6px 12px',
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}>
                  Assign KT
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetails;