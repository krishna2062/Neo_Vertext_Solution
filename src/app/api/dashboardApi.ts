import { API_BASE_URL } from "./constants";
import { http } from "./http";

export type DashboardStatsDto = {
  TotalUsers: number;
  ActiveUsers: number;
  TotalProjects: number;
  PublishedProjects: number;
  TotalServices: number;
  PublishedServices: number;
  TotalBlogs: number;
  PublishedBlogs: number;
  TotalOrders: number;
  PendingOrders: number;
  CompletedOrders: number;
  TotalMessages: number;
  UnreadMessages: number;
  TotalClients: number;
  TotalRevenue: number;
  TotalTeamMembers: number;
};

export type RecentActivityDto = {
  id: number;
  type: string;
  description: string;
  createdAt: string;
  userName?: string;
};

export type ChartDataDto = { Label: string; Value: number };
export type RevenueChartDto = { Month: string; Revenue: number };

export const dashboardApi = {
  stats: (token: string) => http.get<DashboardStatsDto>(`${API_BASE_URL}/api/Dashboard/stats`, token),
  recentActivities: (token: string) => http.get<RecentActivityDto[]>(`${API_BASE_URL}/api/Dashboard/recent-activities`, token),
  revenueChart: (token: string) => http.get<RevenueChartDto[]>(`${API_BASE_URL}/api/Dashboard/revenue-chart`, token),
  projectStatusChart: (token: string) => http.get<ChartDataDto[]>(`${API_BASE_URL}/api/Dashboard/project-status-chart`, token),
  serviceStatusChart: (token: string) => http.get<ChartDataDto[]>(`${API_BASE_URL}/api/Dashboard/service-status-chart`, token),
};

