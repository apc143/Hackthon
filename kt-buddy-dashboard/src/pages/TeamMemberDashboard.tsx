import React from 'react';
import MetricCard from '../components/MetricCard';
import ChartCard from '../components/ChartCard';
import TableCard from '../components/TableCard';
import { BookOpen, Target, Users, Clock, TrendingUp, Award } from 'lucide-react';

const TeamMemberDashboard: React.FC = () => {
  // Mock data for team member dashboard
  const skillProgressData = [
    { name: 'React', value: 85 },
    { name: 'Node.js', value: 72 },
    { name: 'TypeScript', value: 90 },
    { name: 'Database', value: 65 },
    { name: 'DevOps', value: 45 },
  ];

  const learningJourneyData = [
    { name: 'Week 1', value: 20 },
    { name: 'Week 2', value: 45 },
    { name: 'Week 3', value: 65 },
    { name: 'Week 4', value: 80 },
    { name: 'Week 5', value: 85 },
    { name: 'Week 6', value: 92 },
  ];

  const mentorshipData = [
    {
      name: { type: 'avatar', name: 'Sarah Chen' },
      expertise: 'React & Frontend',
      sessions: '8 completed',
      rating: { type: 'badge', text: '4.9★', variant: 'success' },
      nextSession: '2024-10-15'
    },
    {
      name: { type: 'avatar', name: 'Mike Rodriguez' },
      expertise: 'Backend & APIs',
      sessions: '5 completed',
      rating: { type: 'badge', text: '4.8★', variant: 'success' },
      nextSession: '2024-10-16'
    },
    {
      name: { type: 'avatar', name: 'Alex Kumar' },
      expertise: 'DevOps & Cloud',
      sessions: '3 completed',
      rating: { type: 'badge', text: '4.7★', variant: 'success' },
      nextSession: '2024-10-18'
    },
  ];

  const upcomingTasksData = [
    {
      task: 'Complete React Hooks Assessment',
      deadline: '2024-10-15',
      priority: { type: 'badge', text: 'High', variant: 'danger' },
      progress: { type: 'progress', value: 75 }
    },
    {
      task: 'Review TypeScript Best Practices',
      deadline: '2024-10-17',
      priority: { type: 'badge', text: 'Medium', variant: 'warning' },
      progress: { type: 'progress', value: 30 }
    },
    {
      task: 'Database Design Workshop',
      deadline: '2024-10-20',
      priority: { type: 'badge', text: 'Low', variant: 'success' },
      progress: { type: 'progress', value: 0 }
    },
  ];

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Learning Progress"
          value="78%"
          change={{ value: '+12%', type: 'increase' }}
          icon={TrendingUp}
        />
        <MetricCard
          title="Skills Mastered"
          value="12"
          change={{ value: '+3', type: 'increase' }}
          icon={Award}
        />
        <MetricCard
          title="Study Hours"
          value="156"
          change={{ value: '+24h', type: 'increase' }}
          icon={Clock}
        />
        <MetricCard
          title="Peer Connections"
          value="28"
          change={{ value: '+5', type: 'increase' }}
          icon={Users}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Skill Development Progress"
          subtitle="Current competency levels across different technologies"
          type="bar"
          data={skillProgressData}
          dataKey="value"
          nameKey="name"
          colors={['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444']}
          showFilter={true}
          filterOptions={['All Skills', 'Frontend', 'Backend', 'DevOps']}
        />
        
        <ChartCard
          title="Learning Journey"
          subtitle="Weekly progress over the past 6 weeks"
          type="line"
          data={learningJourneyData}
          dataKey="value"
          nameKey="name"
          colors={['#8B5CF6']}
        />
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TableCard
          title="My Mentors"
          subtitle="Connect with experienced professionals"
          headers={['Mentor', 'Expertise', 'Sessions', 'Rating', 'Next Session']}
          data={mentorshipData}
          showActions={true}
          actionLabel="View All Mentors"
        />
        
        <TableCard
          title="Upcoming Tasks"
          subtitle="Your learning milestones and deadlines"
          headers={['Task', 'Deadline', 'Priority', 'Progress']}
          data={upcomingTasksData}
          showActions={true}
          actionLabel="View All Tasks"
        />
      </div>

      {/* Additional Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center mb-4">
            <BookOpen size={24} className="mr-3" />
            <h3 className="text-lg font-semibold">Learning Path</h3>
          </div>
          <p className="text-sm opacity-90 mb-4">
            Continue your Full-Stack Developer journey. You're 78% complete!
          </p>
          <div className="w-full bg-white/20 rounded-full h-2 mb-4">
            <div className="bg-white h-2 rounded-full" style={{ width: '78%' }}></div>
          </div>
          <button className="bg-white/20 hover:bg-white/30 text-white text-sm font-medium py-2 px-4 rounded transition-colors">
            Continue Learning
          </button>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <Target size={24} className="mr-3 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Weekly Goal</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Complete 15 hours of learning this week
          </p>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-900">12/15 hours</span>
            <span className="text-sm text-gray-500">80%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-purple-600 h-2 rounded-full" style={{ width: '80%' }}></div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <Users size={24} className="mr-3 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Study Group</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Join your peers for collaborative learning
          </p>
          <div className="flex -space-x-2 mb-4">
            {['JD', 'SM', 'AK', 'LP'].map((initial, index) => (
              <div 
                key={index}
                className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center border-2 border-white"
              >
                <span className="text-white text-xs font-medium">{initial}</span>
              </div>
            ))}
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center border-2 border-white">
              <span className="text-gray-600 text-xs font-medium">+3</span>
            </div>
          </div>
          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium py-2 px-4 rounded transition-colors">
            Join Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeamMemberDashboard;