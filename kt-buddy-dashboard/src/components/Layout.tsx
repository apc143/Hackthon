import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, 
  UserCheck, 
  BarChart3, 
  BookOpen, 
  Target, 
  Settings, 
  HelpCircle, 
  Search,
  Bell,
  Filter,
  Download,
  Menu
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [activeRole, setActiveRole] = useState<'team-member' | 'manager'>('team-member');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const teamMemberNavItems = [
    { icon: BarChart3, label: 'Dashboard', path: '/team-member', section: 'GENERAL' },
    { icon: BookOpen, label: 'Learning Path', path: '/team-member/learning', section: 'GENERAL' },
    { icon: Target, label: 'My Progress', path: '/team-member/progress', section: 'GENERAL' },
    { icon: Users, label: 'Peer Network', path: '/team-member/peers', section: 'TOOLS' },
    { icon: UserCheck, label: 'Mentorship', path: '/team-member/mentorship', section: 'TOOLS' },
  ];

  const managerNavItems = [
    { icon: BarChart3, label: 'Dashboard', path: '/manager', section: 'GENERAL' },
    { icon: Users, label: 'Team Overview', path: '/manager/team', section: 'GENERAL' },
    { icon: Target, label: 'KT Analytics', path: '/manager/analytics', section: 'GENERAL' },
    { icon: BookOpen, label: 'Resources', path: '/manager/resources', section: 'TOOLS' },
    { icon: UserCheck, label: 'Assignments', path: '/manager/assignments', section: 'TOOLS' },
  ];

  const supportItems = [
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: HelpCircle, label: 'Help', path: '/help' },
  ];

  const currentNavItems = activeRole === 'team-member' ? teamMemberNavItems : managerNavItems;
  const currentPath = location.pathname;

  const handleRoleSwitch = (role: 'team-member' | 'manager') => {
    setActiveRole(role);
    window.history.pushState({}, '', `/${role}`);
    window.location.reload();
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg border-r border-gray-200 transition-all duration-300`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">KT</span>
              </div>
              {sidebarOpen && <span className="font-semibold text-gray-900">KT Buddy</span>}
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <Menu size={16} />
            </button>
          </div>

          {/* Role Switcher */}
          {sidebarOpen && (
            <div className="p-4 border-b border-gray-200">
              <div className="bg-gray-100 p-1 rounded-lg flex">
                <button
                  onClick={() => handleRoleSwitch('team-member')}
                  className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                    activeRole === 'team-member'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Team Member
                </button>
                <button
                  onClick={() => handleRoleSwitch('manager')}
                  className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                    activeRole === 'manager'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Manager
                </button>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex-1 px-3 py-4">
            {/* General Section */}
            {sidebarOpen && (
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                GENERAL
              </div>
            )}
            <nav className="space-y-1">
              {currentNavItems
                .filter(item => item.section === 'GENERAL')
                .map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPath === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                        isActive
                          ? 'bg-purple-50 text-purple-700 border-r-2 border-purple-600'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={16} className="mr-3" />
                      {sidebarOpen && item.label}
                    </Link>
                  );
                })}
            </nav>

            {/* Tools Section */}
            {sidebarOpen && (
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 mt-6">
                TOOLS
              </div>
            )}
            <nav className="space-y-1">
              {currentNavItems
                .filter(item => item.section === 'TOOLS')
                .map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPath === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                        isActive
                          ? 'bg-purple-50 text-purple-700 border-r-2 border-purple-600'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={16} className="mr-3" />
                      {sidebarOpen && item.label}
                    </Link>
                  );
                })}
            </nav>

            {/* Support Section */}
            {sidebarOpen && (
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 mt-6">
                SUPPORT
              </div>
            )}
            <nav className="space-y-1">
              {supportItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    <Icon size={16} className="mr-3" />
                    {sidebarOpen && item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Upgrade Plan */}
          {sidebarOpen && (
            <div className="p-4 border-t border-gray-200">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 rounded-lg text-white">
                <div className="flex items-center mb-2">
                  <Target size={16} className="mr-2" />
                  <span className="text-sm font-medium">Pro Plan</span>
                </div>
                <p className="text-xs opacity-90 mb-3">
                  Unlock advanced KT analytics and AI insights
                </p>
                <button className="w-full bg-white/20 hover:bg-white/30 text-white text-xs font-medium py-2 px-3 rounded transition-colors">
                  Upgrade Plan
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>Oct 18 - Nov 18</span>
                <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-50">
                  <span>Monthly</span>
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search"
                  className="pl-9 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent w-64"
                />
              </div>
              
              {/* Actions */}
              <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                <Filter size={16} />
                <span className="text-sm">Filter</span>
              </button>
              
              <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                <Download size={16} />
                <span className="text-sm">Export</span>
              </button>
              
              <button className="p-2 hover:bg-gray-100 rounded-md">
                <Bell size={16} className="text-gray-500" />
              </button>
              
              {/* Profile */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">JD</span>
                </div>
                <div className="text-sm">
                  <div className="font-medium text-gray-900">John Doe</div>
                  <div className="text-gray-500">Software Engineer</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;