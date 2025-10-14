import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:3001';
const OFFLINE = process.env.REACT_APP_OFFLINE === 'true';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
});

export interface DashboardStats {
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

export interface TeamMember {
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

class ApiService {
  async getTeamMembers(): Promise<TeamMember[]> {
    if (OFFLINE) return [];
    const response = await api.get('/team-members');
    return response.data;
  }

  async getTeamMemberById(id: string): Promise<TeamMember> {
    const response = await api.get(`/team-members/${id}`);
    return response.data;
  }

  async updateTeamMember(id: string, data: Partial<TeamMember>): Promise<TeamMember> {
    const response = await api.put(`/team-members/${id}`, data);
    return response.data;
  }

  async getDashboardStats(): Promise<DashboardStats> {
    if (OFFLINE) {
      return {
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
      };
    }
    const response = await api.get('/dashboard-stats');
    return response.data;
  }

  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    const response = await axios.get(`${API_BASE_URL}/health`);
    return response.data;
  }
}

const apiService = new ApiService();
export default apiService;