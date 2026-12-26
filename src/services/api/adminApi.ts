import { apiClient } from "@/services/api/client";
import { API_ENDPOINTS } from "@/services/endpoints";
import type {
  ActivityDto,
  AddDriverRequestDto,
  AddStudentRequestDto,
  AdminDashboardSummaryDto,
  BusDashboardDto,
  DriverRecordDto,
  NotificationItemDto,
  ParentRecordDto,
  ParentWriteRequestDto,
  RouteRecordDto,
  StatCardDto,
  StationRecordDto,
  StudentRecordDto,
} from "@/types/api";

export const adminApi = {
  async getDashboardSummary(): Promise<AdminDashboardSummaryDto> {
    const { data } = await apiClient.get<AdminDashboardSummaryDto>(
      API_ENDPOINTS.admin.dashboardSummary,
    );
    return data;
  },

  async getStats(): Promise<StatCardDto[]> {
    const { data } = await apiClient.get<StatCardDto[]>(API_ENDPOINTS.admin.stats);
    return data;
  },

  async getBuses(): Promise<BusDashboardDto[]> {
    const { data } = await apiClient.get<BusDashboardDto[]>(API_ENDPOINTS.admin.buses);
    return data;
  },

  async addBus(payload: { busNumber: string; isActive: boolean }): Promise<unknown> {
    const { data } = await apiClient.post(API_ENDPOINTS.admin.buses, payload);
    return data;
  },

  async updateBus(
    currentBusNumber: string,
    payload: { busNumber: string; isActive: boolean },
  ): Promise<unknown> {
    const { data } = await apiClient.put(
      API_ENDPOINTS.admin.busByNumber(currentBusNumber),
      payload,
    );
    return data;
  },

  async deleteBus(busNumber: string): Promise<unknown> {
    const { data } = await apiClient.delete(
      API_ENDPOINTS.admin.busByNumber(busNumber),
    );
    return data;
  },

  async getActivities(): Promise<ActivityDto[]> {
    const { data } = await apiClient.get<ActivityDto[]>(API_ENDPOINTS.admin.activities);
    return data;
  },

  async getDrivers(): Promise<DriverRecordDto[]> {
    const { data } = await apiClient.get<DriverRecordDto[]>(API_ENDPOINTS.admin.drivers);
    return data;
  },

  async addDriver(payload: AddDriverRequestDto): Promise<unknown> {
    const { data } = await apiClient.post(API_ENDPOINTS.admin.drivers, payload);
    return data;
  },

  async updateDriver(id: number, payload: AddDriverRequestDto): Promise<unknown> {
    const { data } = await apiClient.put(API_ENDPOINTS.admin.driverById(id), payload);
    return data;
  },

  async deleteDriver(id: number): Promise<unknown> {
    const { data } = await apiClient.delete(API_ENDPOINTS.admin.driverById(id));
    return data;
  },

  async getStudents(): Promise<StudentRecordDto[]> {
    const { data } = await apiClient.get<StudentRecordDto[]>(API_ENDPOINTS.admin.students);
    return data;
  },

  async addStudent(payload: AddStudentRequestDto): Promise<unknown> {
    const { data } = await apiClient.post(API_ENDPOINTS.admin.students, payload);
    return data;
  },

  async updateStudent(id: number, payload: Partial<StudentRecordDto>): Promise<unknown> {
    const { data } = await apiClient.put(API_ENDPOINTS.admin.studentById(id), payload);
    return data;
  },

  async deleteStudent(id: number): Promise<unknown> {
    const { data } = await apiClient.delete(API_ENDPOINTS.admin.studentById(id));
    return data;
  },

  async getParents(): Promise<ParentRecordDto[]> {
    const { data } = await apiClient.get<ParentRecordDto[]>(API_ENDPOINTS.admin.parents);
    return data;
  },

  async addParent(payload: ParentWriteRequestDto): Promise<unknown> {
    const { data } = await apiClient.post(API_ENDPOINTS.admin.parents, payload);
    return data;
  },

  async updateParent(id: number, payload: ParentWriteRequestDto): Promise<unknown> {
    const { data } = await apiClient.put(API_ENDPOINTS.admin.parentById(id), payload);
    return data;
  },

  async deleteParent(id: number): Promise<unknown> {
    const { data } = await apiClient.delete(API_ENDPOINTS.admin.parentById(id));
    return data;
  },

  async getRoutes(): Promise<RouteRecordDto[]> {
    const { data } = await apiClient.get<RouteRecordDto[]>(API_ENDPOINTS.routes.list);
    return data;
  },

  async addRoute(payload: { name: string; isActive: boolean }): Promise<unknown> {
    const { data } = await apiClient.post(API_ENDPOINTS.admin.routes, payload);
    return data;
  },

  async updateRoute(id: number, payload: { name: string; isActive: boolean }): Promise<unknown> {
    const { data } = await apiClient.put(API_ENDPOINTS.admin.routeById(id), payload);
    return data;
  },

  async deleteRoute(id: number): Promise<unknown> {
    const { data } = await apiClient.delete(API_ENDPOINTS.admin.routeById(id));
    return data;
  },

  async getStations(): Promise<StationRecordDto[]> {
    const { data } = await apiClient.get<StationRecordDto[]>(API_ENDPOINTS.routes.stations);
    return data;
  },

  async addStation(payload: { name: string; isActive: boolean }): Promise<unknown> {
    const { data } = await apiClient.post(API_ENDPOINTS.admin.stations, payload);
    return data;
  },

  async updateStation(id: number, payload: { name: string; isActive: boolean }): Promise<unknown> {
    const { data } = await apiClient.put(API_ENDPOINTS.admin.stationById(id), payload);
    return data;
  },

  async deleteStation(id: number): Promise<unknown> {
    const { data } = await apiClient.delete(API_ENDPOINTS.admin.stationById(id));
    return data;
  },

  async getNotifications(userId: number): Promise<NotificationItemDto[]> {
    const { data } = await apiClient.get<NotificationItemDto[]>(
      API_ENDPOINTS.notifications.byUser(userId),
    );
    return data;
  },

  async updateSubscriptionStatus(subscriptionId: number, status: string): Promise<unknown> {
    const { data } = await apiClient.put(
      API_ENDPOINTS.subscriptions.updateStatus(subscriptionId),
      { status },
    );
    return data;
  },

  async approveStationRequest(requestId: number, status: "APPROVED" | "REJECTED"): Promise<unknown> {
    const { data } = await apiClient.put(API_ENDPOINTS.stations.approve(requestId), { status });
    return data;
  },
};
