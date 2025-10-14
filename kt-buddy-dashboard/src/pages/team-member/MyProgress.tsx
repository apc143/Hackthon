import React from 'react';

const MyProgress: React.FC = () => {
  const skills = [
    { name: 'React', level: 85, category: 'Frontend' },
    { name: 'TypeScript', level: 78, category: 'Language' },
    { name: 'Node.js', level: 65, category: 'Backend' },
    { name: 'MongoDB', level: 72, category: 'Database' },
    { name: 'Git', level: 90, category: 'Tools' },
    { name: 'Testing', level: 55, category: 'QA' }
  ];

  const achievements = [
    {
      title: 'React Master',
      description: 'Completed advanced React concepts',
      date: '2 weeks ago',
      icon: '🏆',
      type: 'gold'
    },
    {
      title: 'Team Player',
      description: 'Helped 5 team members with KT sessions',
      date: '1 month ago',
      icon: '🤝',
      type: 'silver'
    },
    {
      title: 'Fast Learner',
      description: 'Completed TypeScript course in record time',
      date: '1 month ago',
      icon: '⚡',
      type: 'bronze'
    }
  ];

  const recentActivities = [
    {
      activity: 'Completed "Advanced React Hooks" lesson',
      time: '2 hours ago',
      type: 'learning'
    },
    {
      activity: 'Attended KT session on "State Management"',
      time: '1 day ago',
      type: 'session'
    },
    {
      activity: 'Submitted project: E-commerce Dashboard',
      time: '3 days ago',
      type: 'project'
    },
    {
      activity: 'Mentored junior developer on React basics',
      time: '1 week ago',
      type: 'mentoring'
    }
  ];

  const getSkillColor = (level: number) => {
    if (level >= 80) return '#10b981';
    if (level >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'learning': return '📚';
      case 'session': return '🎯';
      case 'project': return '💼';
      case 'mentoring': return '👨‍🏫';
      default: return '📌';
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          My Progress
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Track your learning journey and skill development
        </p>
      </div>

      {/* Progress Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#7c3aed', marginBottom: '8px' }}>
            73%
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Overall Progress</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#10b981', marginBottom: '8px' }}>
            156
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Hours Learned</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#f59e0b', marginBottom: '8px' }}>
            24
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>KT Sessions</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#ef4444', marginBottom: '8px' }}>
            8
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Projects Completed</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Skills Progress */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
            Skills Progress
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {skills.map((skill, index) => (
              <div key={index}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div>
                    <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>{skill.name}</span>
                    <span style={{ 
                      fontSize: '12px', 
                      color: '#6b7280', 
                      marginLeft: '8px',
                      padding: '2px 6px',
                      backgroundColor: '#f3f4f6',
                      borderRadius: '8px'
                    }}>
                      {skill.category}
                    </span>
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: getSkillColor(skill.level) }}>
                    {skill.level}%
                  </span>
                </div>
                <div style={{
                  height: '8px',
                  backgroundColor: '#f3f4f6',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${skill.level}%`,
                    height: '100%',
                    backgroundColor: getSkillColor(skill.level),
                    transition: 'width 0.3s ease'
                  }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
            Recent Activity
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {recentActivities.map((activity, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <span style={{ fontSize: '20px' }}>{getActivityIcon(activity.type)}</span>
                <div>
                  <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#111827' }}>
                    {activity.activity}
                  </p>
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        marginTop: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
          Achievements
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {achievements.map((achievement, index) => (
            <div
              key={index}
              style={{
                padding: '16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              <span style={{ fontSize: '32px' }}>{achievement.icon}</span>
              <div>
                <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
                  {achievement.title}
                </h4>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 4px 0' }}>
                  {achievement.description}
                </p>
                <span style={{ fontSize: '12px', color: '#9ca3af' }}>{achievement.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyProgress;