import React from 'react';

const KTAnalytics: React.FC = () => {
  const analyticsData = {
    totalSessions: 156,
    completionRate: 89,
    avgRating: 4.6,
    hoursDelivered: 234
  };

  const sessionsByMonth = [
    { month: 'Jan', sessions: 12, completion: 85 },
    { month: 'Feb', sessions: 18, completion: 90 },
    { month: 'Mar', sessions: 15, completion: 88 },
    { month: 'Apr', sessions: 22, completion: 92 },
    { month: 'May', sessions: 19, completion: 87 },
    { month: 'Jun', sessions: 25, completion: 94 }
  ];

  const topMentors = [
    { name: 'Sarah Johnson', sessions: 24, rating: 4.9, specialties: ['System Design', 'Leadership'] },
    { name: 'Michael Chen', sessions: 18, rating: 4.8, specialties: ['Frontend', 'Architecture'] },
    { name: 'Lisa Wang', sessions: 16, rating: 4.7, specialties: ['Backend', 'DevOps'] },
    { name: 'David Kim', sessions: 14, rating: 4.6, specialties: ['Testing', 'Quality'] }
  ];

  const skillAreas = [
    { skill: 'Frontend Development', sessions: 45, demand: 'High', trend: '+15%' },
    { skill: 'Backend Development', sessions: 38, demand: 'High', trend: '+12%' },
    { skill: 'System Design', sessions: 32, demand: 'Medium', trend: '+8%' },
    { skill: 'DevOps', sessions: 28, demand: 'Medium', trend: '+5%' },
    { skill: 'Testing', sessions: 24, demand: 'Low', trend: '+3%' },
    { skill: 'Mobile Development', sessions: 18, demand: 'Growing', trend: '+25%' }
  ];

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'High': return '#ef4444';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#10b981';
      case 'Growing': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getTrendColor = (trend: string) => {
    return trend.startsWith('+') ? '#10b981' : '#ef4444';
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          KT Analytics
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Analyze knowledge transfer effectiveness and identify improvement opportunities
        </p>
      </div>

      {/* Analytics Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '48px', fontWeight: '700', color: '#7c3aed', marginBottom: '8px' }}>
            {analyticsData.totalSessions}
          </div>
          <p style={{ color: '#6b7280', fontSize: '16px', margin: '0 0 8px 0' }}>Total KT Sessions</p>
          <span style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>+12% from last month</span>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '48px', fontWeight: '700', color: '#10b981', marginBottom: '8px' }}>
            {analyticsData.completionRate}%
          </div>
          <p style={{ color: '#6b7280', fontSize: '16px', margin: '0 0 8px 0' }}>Completion Rate</p>
          <span style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>+5% from last month</span>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '48px', fontWeight: '700', color: '#f59e0b', marginBottom: '8px' }}>
            {analyticsData.avgRating}
          </div>
          <p style={{ color: '#6b7280', fontSize: '16px', margin: '0 0 8px 0' }}>Average Rating</p>
          <span style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>+0.2 from last month</span>
        </div>
      </div>

      {/* Chart Section */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb',
        marginBottom: '24px'
      }}>
        <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '24px', color: '#111827' }}>
          Monthly KT Sessions & Completion Rate
        </h3>
        
        <div style={{ height: '320px', display: 'flex', alignItems: 'end', gap: '32px', padding: '0 40px 40px 0', position: 'relative' }}>
          {sessionsByMonth.map((data, index) => {
            const maxHeight = 240;
            const sessionsHeight = (data.sessions / 25) * maxHeight;
            const completionHeight = (data.completion / 100) * maxHeight;
            
            return (
              <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {/* Stacked Bar */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{
                    width: '48px',
                    height: `${completionHeight}px`,
                    backgroundColor: '#10b981',
                    borderRadius: '6px',
                    position: 'relative',
                    minHeight: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {/* Sessions portion (purple) inside completion bar */}
                    <div style={{
                      width: '48px',
                      height: `${sessionsHeight}px`,
                      backgroundColor: '#7c3aed',
                      borderRadius: '6px',
                      position: 'absolute',
                      bottom: '0',
                      left: '0'
                    }}></div>
                  </div>
                </div>
                
                {/* Labels */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '14px', color: '#111827', fontWeight: '600', marginBottom: '2px' }}>
                    {data.sessions}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '6px' }}>
                    {data.completion}%
                  </div>
                  <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>
                    {data.month}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div style={{ display: 'flex', gap: '32px', fontSize: '14px', paddingTop: '16px', borderTop: '1px solid #f3f4f6' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '16px', height: '16px', backgroundColor: '#7c3aed', borderRadius: '4px' }}></div>
            <span style={{ color: '#6b7280' }}>Sessions</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '16px', height: '16px', backgroundColor: '#10b981', borderRadius: '4px' }}></div>
            <span style={{ color: '#6b7280' }}>Completion Rate (%)</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '24px' }}>
        {/* Top Mentors */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
            Top Mentors
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {topMentors.map((mentor, index) => (
              <div
                key={index}
                style={{
                  padding: '12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#111827', margin: 0 }}>
                    {mentor.name}
                  </h4>
                  <span style={{ fontSize: '12px', color: '#f59e0b' }}>
                    ⭐ {mentor.rating}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                  {mentor.sessions} sessions delivered
                </div>
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {mentor.specialties.map((specialty, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: '2px 6px',
                        backgroundColor: '#f3f4f6',
                        borderRadius: '8px',
                        fontSize: '10px',
                        color: '#4b5563'
                      }}
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skill Areas Analysis */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e5e7eb'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
            Skill Areas & Demand Analysis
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
            Export Report
          </button>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Skill Area
                </th>
                <th style={{ textAlign: 'center', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Sessions
                </th>
                <th style={{ textAlign: 'center', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Demand
                </th>
                <th style={{ textAlign: 'center', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Growth Trend
                </th>
                <th style={{ textAlign: 'center', padding: '12px 8px', fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                  Progress
                </th>
              </tr>
            </thead>
            <tbody>
              {skillAreas.map((skill, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '16px 8px' }}>
                    <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>
                      {skill.skill}
                    </span>
                  </td>
                  <td style={{ padding: '16px 8px', textAlign: 'center' }}>
                    <span style={{ fontSize: '14px', color: '#374151' }}>{skill.sessions}</span>
                  </td>
                  <td style={{ padding: '16px 8px', textAlign: 'center' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      backgroundColor: getDemandColor(skill.demand) + '20',
                      color: getDemandColor(skill.demand)
                    }}>
                      {skill.demand}
                    </span>
                  </td>
                  <td style={{ padding: '16px 8px', textAlign: 'center' }}>
                    <span style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: getTrendColor(skill.trend)
                    }}>
                      {skill.trend}
                    </span>
                  </td>
                  <td style={{ padding: '16px 8px' }}>
                    <div style={{
                      width: '100%',
                      height: '6px',
                      backgroundColor: '#f3f4f6',
                      borderRadius: '3px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        width: `${(skill.sessions / 45) * 100}%`,
                        height: '100%',
                        backgroundColor: '#7c3aed',
                        transition: 'width 0.3s ease'
                      }}></div>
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

export default KTAnalytics;