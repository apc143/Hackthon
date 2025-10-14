import React from 'react';

const Resources: React.FC = () => {
  const resources = [
    {
      id: 1,
      title: 'React Advanced Patterns Guide',
      type: 'Documentation',
      category: 'Frontend',
      author: 'Sarah Johnson',
      lastUpdated: '2024-10-10',
      downloads: 156,
      rating: 4.8,
      tags: ['React', 'Patterns', 'Advanced']
    },
    {
      id: 2,
      title: 'System Design Best Practices',
      type: 'Video Course',
      category: 'Architecture',
      author: 'Michael Chen',
      lastUpdated: '2024-10-08',
      downloads: 89,
      rating: 4.9,
      tags: ['System Design', 'Architecture', 'Scalability']
    },
    {
      id: 3,
      title: 'Code Review Checklist',
      type: 'Template',
      category: 'Process',
      author: 'Lisa Wang',
      lastUpdated: '2024-10-05',
      downloads: 203,
      rating: 4.7,
      tags: ['Code Review', 'Quality', 'Process']
    },
    {
      id: 4,
      title: 'TypeScript Migration Guide',
      type: 'Documentation',
      category: 'Language',
      author: 'David Kim',
      lastUpdated: '2024-09-28',
      downloads: 134,
      rating: 4.6,
      tags: ['TypeScript', 'Migration', 'JavaScript']
    }
  ];

  const categories = [
    { name: 'Frontend', count: 24, color: '#3b82f6' },
    { name: 'Backend', count: 18, color: '#10b981' },
    { name: 'Architecture', count: 12, color: '#f59e0b' },
    { name: 'Process', count: 15, color: '#8b5cf6' },
    { name: 'Testing', count: 9, color: '#ef4444' },
    { name: 'DevOps', count: 7, color: '#6366f1' }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Documentation': return '📄';
      case 'Video Course': return '🎥';
      case 'Template': return '📋';
      case 'Tool': return '🛠️';
      default: return '📁';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Documentation': return '#3b82f6';
      case 'Video Course': return '#ef4444';
      case 'Template': return '#10b981';
      case 'Tool': return '#f59e0b';
      default: return '#6b7280';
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
          Curated learning resources, templates, and tools for your team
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
            89
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Total Resources</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#10b981', marginBottom: '8px' }}>
            582
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Total Downloads</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#f59e0b', marginBottom: '8px' }}>
            4.7
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Average Rating</p>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '700', color: '#ef4444', marginBottom: '8px' }}>
            6
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Categories</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Resources List */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: 0 }}>
              Available Resources
            </h3>
            <div style={{ display: 'flex', gap: '8px' }}>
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
                Filter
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
                Add Resource
              </button>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {resources.map((resource) => (
              <div
                key={resource.id}
                style={{
                  padding: '16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span style={{ fontSize: '20px' }}>{getTypeIcon(resource.type)}</span>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: 0 }}>
                        {resource.title}
                      </h4>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontWeight: '500',
                          backgroundColor: getTypeColor(resource.type) + '20',
                          color: getTypeColor(resource.type)
                        }}
                      >
                        {resource.type}
                      </span>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>
                        by {resource.author}
                      </span>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>
                        Updated: {resource.lastUpdated}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {resource.tags.map((tag, index) => (
                        <span
                          key={index}
                          style={{
                            padding: '2px 6px',
                            backgroundColor: '#f3f4f6',
                            borderRadius: '8px',
                            fontSize: '10px',
                            color: '#4b5563'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '14px', color: '#f59e0b', marginBottom: '4px' }}>
                      ⭐ {resource.rating}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                      📥 {resource.downloads} downloads
                    </div>
                    <button style={{
                      padding: '6px 12px',
                      backgroundColor: '#7c3aed',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}>
                      Download
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories & Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Categories */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
              Categories
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {categories.map((category, index) => (
                <div
                  key={index}
                  style={{
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: category.color
                        }}
                      ></div>
                      <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>
                        {category.name}
                      </span>
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: '600', color: category.color }}>
                      {category.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
              Quick Actions
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#7c3aed',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                textAlign: 'left'
              }}>
                📤 Upload Resource
              </button>
              
              <button style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#f3f4f6',
                color: '#374151',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                textAlign: 'left'
              }}>
                📊 Usage Analytics
              </button>
              
              <button style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#f3f4f6',
                color: '#374151',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                textAlign: 'left'
              }}>
                🏷️ Manage Categories
              </button>
              
              <button style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#f3f4f6',
                color: '#374151',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                textAlign: 'left'
              }}>
                💬 Request Resource
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;