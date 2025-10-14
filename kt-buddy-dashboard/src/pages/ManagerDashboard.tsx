import React from 'react';
import MetricCard from '../components/MetricCard';
import ChartCard from '../components/ChartCard';
import TableCard from '../components/TableCard';
import { Users, Target, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const ManagerDashboard: React.FC = () => {
  // Mock data for manager dashboard
  const teamProgressData = [
    { name: 'Frontend Team', value: 85 },
    { name: 'Backend Team', value: 78 },
    { name: 'DevOps Team', value: 92 },
    { name: 'QA Team', value: 71 },
    { name: 'Design Team', value: 88 },
  ];

  const ktCompletionData = [
    { name: 'Jan', value: 65 },
    { name: 'Feb', value: 72 },
    { name: 'Mar', value: 78 },
    { name: 'Apr', value: 85 },
    { name: 'May', value: 82 },
    { name: 'Jun', value: 88 },
  ];

  const skillDistributionData = [
    { name: 'React/Frontend', value: 350 },
    { name: 'Node.js/Backend', value: 280 },
    { name: 'DevOps/Cloud', value: 180 },
    { name: 'Database', value: 220 },
    { name: 'Mobile Dev', value: 150 },
  ];

  const teamMembersData = [
    {
      name: { type: 'avatar', name: 'John Doe' },
      role: 'Frontend Developer',
      progress: { type: 'progress', value: 85 },
      status: { type: 'badge', text: 'On Track', variant: 'success' },
      lastActive: '2 hours ago'
    },
    {
      name: { type: 'avatar', name: 'Sarah Chen' },
      role: 'Backend Developer',
      progress: { type: 'progress', value: 92 },
      status: { type: 'badge', text: 'Ahead', variant: 'success' },
      lastActive: '1 hour ago'
    },
    {
      name: { type: 'avatar', name: 'Mike Rodriguez' },
      role: 'DevOps Engineer',
      progress: { type: 'progress', value: 68 },
      status: { type: 'badge', text: 'At Risk', variant: 'warning' },
      lastActive: '5 hours ago'
    },
    {
      name: { type: 'avatar', name: 'Emily Johnson' },
      role: 'QA Engineer',
      progress: { type: 'progress', value: 45 },
      status: { type: 'badge', text: 'Behind', variant: 'danger' },
      lastActive: '1 day ago'
    },
  ];

  const ktSessionsData = [
    {
      session: 'React Advanced Patterns',
      mentor: { type: 'avatar', name: 'Alex Kumar' },
      participants: '12 attendees',
      completion: { type: 'progress', value: 95 },
      date: '2024-10-15'
    },
    {
      session: 'Microservices Architecture',
      mentor: { type: 'avatar', name: 'Lisa Wang' },
      participants: '8 attendees',
      completion: { type: 'progress', value: 78 },
      date: '2024-10-14'
    },
    {
      session: 'Database Optimization',
      mentor: { type: 'avatar', name: 'David Park' },
      participants: '15 attendees',
      completion: { type: 'progress', value: 60 },
      date: '2024-10-13'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Team Members"
          value="47"
          change={{ value: '+3', type: 'increase' }}
          icon={Users}
        />
        <MetricCard
          title="Avg. Progress"
          value="82%"
          change={{ value: '+8%', type: 'increase' }}
          icon={TrendingUp}
        />
        <MetricCard
          title="KT Sessions"
          value="156"
          change={{ value: '+12', type: 'increase' }}
          icon={Target}
        />
        <MetricCard
          title="Completion Rate"
          value="89%"
          change={{ value: '+5%', type: 'increase' }}
          icon={CheckCircle}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Team Progress Overview"
          subtitle="Knowledge transfer progress by team"
          type="bar"
          data={teamProgressData}
          dataKey="value"
          nameKey="name"
          colors={['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444']}
          showFilter={true}
          filterOptions={['All Teams', 'Engineering', 'Product', 'Design']}
        />
        
        <ChartCard
          title="KT Completion Trend"
          subtitle="Monthly knowledge transfer completion rates"
          type="line"
          data={ktCompletionData}
          dataKey="value"
          nameKey="name"
          colors={['#8B5CF6']}
        />
      </div>

      {/* Skill Distribution and Team Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          title="Skill Distribution"
          subtitle="Team expertise across technologies"
          type="pie"
          data={skillDistributionData}
          dataKey="value"
          nameKey="name"
          colors={['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444']}
          height={250}
        />
        
        <div className="lg:col-span-2">
          <TableCard
            title="Team Members"
            subtitle="Individual progress and status tracking"
            headers={['Name', 'Role', 'Progress', 'Status', 'Last Active']}
            data={teamMembersData}
            showActions={true}
            actionLabel="Manage Team"
          />
        </div>
      </div>

      {/* KT Sessions and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TableCard
          title="Recent KT Sessions"
          subtitle="Knowledge transfer sessions and completion rates"
          headers={['Session', 'Mentor', 'Participants', 'Completion', 'Date']}
          data={ktSessionsData}
          showActions={true}
          actionLabel="Schedule Session"
        />
        
        <div className="space-y-4">
          {/* Alerts Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <AlertCircle size={20} className="mr-3 text-orange-500" />
              <h3 className="text-lg font-semibold text-gray-900">Alerts & Notifications</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <p className="text-sm font-medium text-red-800">Emily Johnson behind schedule</p>
                  <p className="text-xs text-red-600 mt-1">QA training completion at 45%</p>
                </div>
              </div>
              <div className="flex items-start p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <p className="text-sm font-medium text-yellow-800">Database session needs review</p>
                  <p className="text-xs text-yellow-600 mt-1">Low engagement in recent sessions</p>
                </div>
              </div>
              <div className="flex items-start p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <p className="text-sm font-medium text-blue-800">New mentor available</p>
                  <p className="text-xs text-blue-600 mt-1">Senior architect joined mentorship program</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-white/20 hover:bg-white/30 text-white text-sm font-medium py-3 px-4 rounded transition-colors text-left">
                📊 Generate Team Report
              </button>
              <button className="w-full bg-white/20 hover:bg-white/30 text-white text-sm font-medium py-3 px-4 rounded transition-colors text-left">
                📅 Schedule KT Session
              </button>
              <button className="w-full bg-white/20 hover:bg-white/30 text-white text-sm font-medium py-3 px-4 rounded transition-colors text-left">
                👥 Assign Mentor
              </button>
              <button className="w-full bg-white/20 hover:bg-white/30 text-white text-sm font-medium py-3 px-4 rounded transition-colors text-left">
                🎯 Set Learning Goals
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;