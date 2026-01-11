// src/services/api.ts (production)

import { Ride, Earning, Notification } from "@/types";
import { Driver } from "@/types";

interface AuthResponse {
  token: string;
  user: Driver;
}

interface PaymentResponse {
  success: boolean;
  transactionId: string;
}

interface AIInsight {
  id: string;
  title: string;
  description: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

interface RideFilters {
  status?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

interface EarningsFilters {
  status?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

export class APIClient {
  // Authentification
  async login(_credentials: LoginCredentials): Promise<AuthResponse> {
    // TODO: Implement
    throw new Error("Not implemented");
  }

  async register(_data: RegisterData): Promise<Driver> {
    // TODO: Implement
    throw new Error("Not implemented");
  }

  // Courses
  async getRides(_filters?: RideFilters): Promise<Ride[]> {
    // TODO: Implement
    throw new Error("Not implemented");
  }

  async getRideById(_id: string): Promise<Ride> {
    // TODO: Implement
    throw new Error("Not implemented");
  }

  async updateRideStatus(_id: string, _status: string): Promise<Ride> {
    // TODO: Implement
    throw new Error("Not implemented");
  }

  // Recettes
  async getEarnings(_filters?: EarningsFilters): Promise<Earning[]> {
    // TODO: Implement
    throw new Error("Not implemented");
  }

  async processPayment(
    _earningId: string,
    _method: string
  ): Promise<PaymentResponse> {
    // TODO: Implement
    throw new Error("Not implemented");
  }

  // Notifications
  async getNotifications(): Promise<Notification[]> {
    // TODO: Implement
    throw new Error("Not implemented");
  }

  async markAsRead(_id: string): Promise<void> {
    // TODO: Implement
    throw new Error("Not implemented");
  }

  // IA
  async getAIInsights(): Promise<AIInsight[]> {
    // TODO: Implement
    throw new Error("Not implemented");
  }

  async chatWithAI(_message: string): Promise<string> {
    // TODO: Implement
    throw new Error("Not implemented");
  }
}

export const apiClient = new APIClient();
