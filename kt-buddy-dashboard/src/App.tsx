import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './dashboard.css';

// Import page components
import LearningPath from './pages/team-member/LearningPath';
import MyProgress from './pages/team-member/MyProgress';
import PeerNetwork from './pages/team-member/PeerNetwork';
import Mentorship from './pages/team-member/Mentorship';
import TeamMemberResources from './pages/team-member/Resources';
import TeamOverviewPage from './pages/manager/TeamOverview';
import KTAnalytics from './pages/manager/KTAnalytics';
import ProjectDetails from './pages/ProjectDetails';
import Resources from './pages/manager/Resources';
import Assignments from './pages/manager/Assignments';
import Documents from './pages/Documents';
import TeamMemberDetails from './pages/TeamMemberDetails';
import ChatBot from './components/ChatBot-FrontendOnly';

// Backend API configuration
// Use env vars so we can run the frontend-only (offline) without a backend
const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:3001';
const OFFLINE = process.env.REACT_APP_OFFLINE === 'true';

// Updated types to match backend
interface TeamMember {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  role: string;
  level: string;
  isManager: boolean;
  managerId: string | null;
  technologies: string[];
  experience: string;
  specialization: string;
  certifications: string[];
  bio: string;
}

interface DashboardStats {
  totalEmployees: number;
  activeProjects: number;
  completedKTs: number;
  avgKTTime: string;
  teamOverview: {
    totalMembers: number;
    managersCount: number;
    engineersCount: number;
    activeKTs: number;
  };
}

function App() {
  const [activeRole, setActiveRole] = useState<'team-member' | 'manager'>('manager');
  const [currentPage, setCurrentPage] = useState<string>('dashboard');
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (OFFLINE) {
      // Populate minimal mock data and skip backend calls
      setTeamMembers([]);
      setDashboardStats({
        totalEmployees: 0,
        activeProjects: 0,
        completedKTs: 0,
        avgKTTime: '0 weeks',
        teamOverview: {
          totalMembers: 0,
          managersCount: 0,
          engineersCount: 0,
          activeKTs: 0,
        },
      });
      setLoading(false);
      return;
    }

    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch team members from backend
      const teamResponse = await axios.get(`${API_BASE_URL}/api/team-members`);
      setTeamMembers(teamResponse.data);

      // Fetch dashboard stats from backend
      const statsResponse = await axios.get(`${API_BASE_URL}/api/dashboard-stats`);
      setDashboardStats(statsResponse.data);

    } catch (err) {
      console.error('Error fetching data from backend:', err);
      setError('Failed to connect to backend. Please ensure the server is running on port 3001.');
      
      // Fallback to basic mock data if backend is not available
      setTeamMembers([]);
      setDashboardStats({
        totalEmployees: 0,
        activeProjects: 0,
        completedKTs: 0,
        avgKTTime: "0 weeks",
        teamOverview: {
          totalMembers: 0,
          managersCount: 0,
          engineersCount: 0,
          activeKTs: 0
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePageNavigation = (path: string) => {
    const page = path.split('/').pop() || 'dashboard';
    setCurrentPage(page === activeRole ? 'dashboard' : page);
  };

  const getNavIcon = (label: string, index: number) => {
    const iconMap: { [key: string]: string } = {
      'Dashboard': '📊',
      'Learning Path': '📚',
      'My Progress': '📈',
      'Peer Network': '👥',
      'Mentorship': '👨‍🏫',
      'Team Overview': '👥',
      'KT Analytics': '📊',
      'Project Details': '📋',
      'Resources': '📁',
      'Assignments': '🎯'
    };
    return iconMap[label] || '📊';
  };

  // Unused helper functions that might be used later
  const handleRoleSwitch = (role: 'team-member' | 'manager') => {
    setActiveRole(role);
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  const getStatusColor = (progress: number) => {
    if (progress >= 80) return 'success';
    if (progress >= 60) return 'warning';
    return 'danger';
  };

  const getStatusText = (progress: number) => {
    if (progress >= 80) return 'On Track';
    if (progress >= 60) return 'At Risk';
    return 'Behind';
  };

  const handleViewDetails = (member: TeamMember) => {
    // For now, we'll just log the member details
    // Later we can implement navigation to the team member details page
    console.log('View details for:', member);
    alert(`View details for ${member.firstName} ${member.lastName} - ${member.role}`);
  };

  if (loading) {
    return (
      <div className="dashboard-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2>Loading KT Buddy Dashboard...</h2>
          <p>Loading with mock data - no backend required!</p>
        </div>
      </div>
    );
  }

  if (error && !OFFLINE) {
    return (
      <div className="dashboard-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center', color: '#dc2626' }}>
          <h2>⚠️ Connection Error</h2>
          <p>{error}</p>
          <button 
            onClick={fetchData}
            style={{ 
              padding: '10px 20px', 
              backgroundColor: '#7c3aed', 
              color: 'white', 
              border: 'none', 
              borderRadius: '6px', 
              cursor: 'pointer' 
            }}
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  const teamMemberNav = [
    { label: 'Dashboard', path: '/team-member', active: currentPage === 'dashboard' },
    { label: 'Learning Path', path: '/team-member/learning', active: currentPage === 'learning' },
    { label: 'My Progress', path: '/team-member/progress', active: currentPage === 'progress' },
    { label: 'Peer Network', path: '/team-member/peers', active: currentPage === 'peers' },
    { label: 'Mentorship', path: '/team-member/mentorship', active: currentPage === 'mentorship' },
    { label: 'Resources', path: '/team-member/resources', active: currentPage === 'resources' },
    { label: 'Documents', path: '/team-member/documents', active: currentPage === 'documents' },
  ];

  const managerNav = [
    { label: 'Dashboard', path: '/manager', active: currentPage === 'dashboard' },
    { label: 'Team Overview', path: '/manager/team', active: currentPage === 'team' },
    { label: 'KT Analytics', path: '/manager/analytics', active: currentPage === 'analytics' },
    { label: 'Project Details', path: '/manager/projects', active: currentPage === 'projects' },
    { label: 'Resources', path: '/manager/resources', active: currentPage === 'resources' },
    { label: 'Assignments', path: '/manager/assignments', active: currentPage === 'assignments' },
    { label: 'Documents', path: '/manager/documents', active: currentPage === 'documents' },
  ];

  const currentNavItems = activeRole === 'team-member' ? teamMemberNav : managerNav;

  const renderDashboardContent = () => {
    // Handle page routing based on currentPage and activeRole
    if (activeRole === 'team-member') {
      switch (currentPage) {
        case 'learning':
          return <LearningPath />;
        case 'progress':
          return <MyProgress />;
        case 'peers':
          return <PeerNetwork />;
        case 'mentorship':
          return <Mentorship />;
        case 'resources':
          return <TeamMemberResources />;
        case 'documents':
          return <Documents />;
        case 'dashboard':
        default:
          return renderTeamMemberDashboard();
      }
    } else {
      switch (currentPage) {
        case 'team':
          return <TeamOverviewPage />;
        case 'analytics':
          return <KTAnalytics />;
        case 'projects':
          return <ProjectDetails />;
        case 'resources':
          return <Resources />;
        case 'assignments':
          return <Assignments />;
        case 'documents':
          return <Documents />;
        case 'dashboard':
        default:
          return renderManagerDashboard();
      }
    }
  };

  const renderTeamMemberDashboard = () => {
      return (
        <>
          {/* Metrics Grid */}
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">Learning Progress</span>
                <span className="metric-icon">📈</span>
              </div>
              <div className="metric-value">72%</div>
              <div className="metric-change positive">
                <span className="change-arrow">↗</span>
                +12% from last month
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">Skills Mastered</span>
                <span className="metric-icon">🏆</span>
              </div>
              <div className="metric-value">8</div>
              <div className="metric-change positive">
                <span className="change-arrow">↗</span>
                +3 this month
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">Study Hours</span>
                <span className="metric-icon">⏱️</span>
              </div>
              <div className="metric-value">32</div>
              <div className="metric-change positive">
                <span className="change-arrow">↗</span>
                +24 this week
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">Peer Connections</span>
                <span className="metric-icon">👥</span>
              </div>
              <div className="metric-value">15</div>
              <div className="metric-change positive">
                <span className="change-arrow">↗</span>
                +5 new connections
              </div>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-header">
                <div>
                  <div className="chart-title">Skill Progress</div>
                  <div className="chart-subtitle">Current competency levels</div>
                </div>
                <select className="filter-btn">
                  <option>All Skills</option>
                  <option>Frontend</option>
                  <option>Backend</option>
                </select>
              </div>
              <div style={{ height: '200px', display: 'flex', alignItems: 'end', gap: '12px', padding: '20px 0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                  <div style={{ width: '100%', height: '120px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', marginBottom: '8px', borderRadius: '4px' }}></div>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>React</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                  <div style={{ width: '100%', height: '90px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', marginBottom: '8px', borderRadius: '4px' }}></div>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>Node.js</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                  <div style={{ width: '100%', height: '140px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', marginBottom: '8px', borderRadius: '4px' }}></div>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>TypeScript</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                  <div style={{ width: '100%', height: '70px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', marginBottom: '8px', borderRadius: '4px' }}></div>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>Database</span>
                </div>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <div>
                  <div className="chart-title">Learning Journey</div>
                  <div className="chart-subtitle">Weekly progress trend</div>
                </div>
              </div>
              <div style={{ height: '200px', display: 'flex', alignItems: 'end', gap: '8px', padding: '20px 0' }}>
                {[20, 35, 45, 60, 75, 85].map((height, index) => (
                  <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '100%', height: `${height}px`, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '4px', marginBottom: '8px' }}></div>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>W{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tables */}
          <div className="table-card">
            <div className="table-header">
              <div>
                <div className="table-title">My Mentors</div>
                <div style={{ fontSize: '14px', color: '#64748b' }}>Connect with experienced professionals</div>
              </div>
              <a href="#" className="see-all-btn">See All</a>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Mentor</th>
                  <th>Expertise</th>
                  <th>Sessions</th>
                  <th>Rating</th>
                  <th>Next Session</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className="profile-avatar">SC</div>
                      <span>Sarah Chen</span>
                    </div>
                  </td>
                  <td>React & Frontend</td>
                  <td>8 completed</td>
                  <td><span className="status-badge success">4.9★</span></td>
                  <td>2024-10-15</td>
                </tr>
                <tr>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className="profile-avatar">MR</div>
                      <span>Mike Rodriguez</span>
                    </div>
                  </td>
                  <td>Backend & APIs</td>
                  <td>5 completed</td>
                  <td><span className="status-badge success">4.8★</span></td>
                  <td>2024-10-16</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      );
  };

  const renderManagerDashboard = () => {
      return (
        <>
          {/* Manager Metrics */}
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">Total Employees</span>
                <span className="metric-icon">👥</span>
              </div>
              <div className="metric-value">{dashboardStats?.totalEmployees || 0}</div>
              <div className="metric-change positive">
                <span className="change-arrow">↗</span>
                Engineering Team
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">Active Projects</span>
                <span className="metric-icon">📊</span>
              </div>
              <div className="metric-value">{dashboardStats?.activeProjects || 0}</div>
              <div className="metric-change positive">
                <span className="change-arrow">↗</span>
                In Progress
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">Completed KTs</span>
                <span className="metric-icon">🎯</span>
              </div>
              <div className="metric-value">{dashboardStats?.completedKTs || 0}</div>
              <div className="metric-change positive">
                <span className="change-arrow">↗</span>
                Total Sessions
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">Avg KT Time</span>
                <span className="metric-icon">⏱️</span>
              </div>
              <div className="metric-value">{dashboardStats?.avgKTTime || '0 weeks'}</div>
              <div className="metric-change positive">
                <span className="change-arrow">↗</span>
                Per Session
              </div>
            </div>
          </div>

          {/* Manager Table */}
          <div className="table-card">
            <div className="table-header">
              <div>
                <div className="table-title">Team Members</div>
                <div style={{ fontSize: '14px', color: '#64748b' }}>Engineering team overview</div>
              </div>
              <a href="#" className="see-all-btn">Manage Team</a>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Team Member</th>
                  <th>Role</th>
                  <th>Experience</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {teamMembers.map((member) => {
                  const initials = (member.firstName[0] + member.lastName[0]).toUpperCase();
                  
                  return (
                    <tr key={member.employeeId}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div className="profile-avatar">{initials}</div>
                          <span>{member.firstName} {member.lastName}</span>
                        </div>
                      </td>
                      <td>{member.role}</td>
                      <td>{member.experience}</td>
                      <td><span className="status-badge active">Active</span></td>
                      <td>
                        <button 
                          className="view-details-btn"
                          onClick={() => handleViewDetails(member)}
                          style={{
                            padding: '4px 12px',
                            backgroundColor: '#4f46e5',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '12px'
                          }}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      );
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">KT</div>
            <span className="logo-text">KT Buddy</span>
          </div>
        </div>

        <div className="nav-section">
          {/* Role Toggle */}
          <div className="role-toggle">
            <button
              className={`role-btn ${activeRole === 'team-member' ? 'active' : ''}`}
              onClick={() => {
                setActiveRole('team-member');
                setCurrentPage('dashboard');
              }}
            >
              Team Member
            </button>
            <button
              className={`role-btn ${activeRole === 'manager' ? 'active' : ''}`}
              onClick={() => {
                setActiveRole('manager');
                setCurrentPage('dashboard');
              }}
            >
              Manager
            </button>
          </div>

          {/* General Section */}
          <div className="nav-label">GENERAL</div>
          {currentNavItems.slice(0, 3).map((item, index) => (
            <button 
              key={index} 
              onClick={() => handlePageNavigation(item.path)} 
              className={`nav-item ${item.active ? 'active' : ''}`}
            >
              <span className="nav-icon">📊</span>
              {item.label}
            </button>
          ))}

          {/* Tools Section */}
          <div className="nav-label" style={{ marginTop: '1.5rem' }}>TOOLS</div>
          {currentNavItems.slice(3).map((item, index) => (
            <button 
              key={index} 
              onClick={() => handlePageNavigation(item.path)} 
              className={`nav-item ${item.active ? 'active' : ''}`}
            >
              <span className="nav-icon">{getNavIcon(item.label, index)}</span>
              {item.label}
            </button>
          ))}

          {/* Support Section */}
          <div className="nav-label" style={{ marginTop: '1.5rem' }}>SUPPORT</div>
          <a href="/settings" className="nav-item">
            <span className="nav-icon">⚙️</span>
            Settings
          </a>
          <a href="/help" className="nav-item">
            <span className="nav-icon">❓</span>
            Help
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <div className="header-left">
            <h1 className="page-title">Dashboard</h1>
            <div className="date-filter">
              <span>Oct 18 - Nov 18</span>
              <button className="filter-btn">
                <span>Monthly</span>
                <span>▼</span>
              </button>
            </div>
          </div>
          
          <div className="header-right">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input type="text" className="search-input" placeholder="Search" />
            </div>
            
            <button className="action-btn">
              <span>📊</span>
              Filter
            </button>
            
            <button className="action-btn">
              <span>📥</span>
              Export
            </button>
            
            <button className="action-btn">🔔</button>
            
            <div className="profile">
              <div>
                <div className="profile-name">John Doe</div>
                <div className="profile-role">{activeRole === 'team-member' ? 'Software Engineer' : 'Engineering Manager'}</div>
              </div>
              <div className="profile-avatar">JD</div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          {renderDashboardContent()}
        </div>
      </div>
      
      {/* ChatBot component - positioned at bottom right */}
      <ChatBot />
    </div>
  );
}

export default App;
