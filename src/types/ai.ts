// src/types/ai.ts

/**
 * Types relatifs à l'IA et aux insights
 */

export interface AIInsight {
  id: string;
  type: 'revenue_prediction' | 'route_recommendation' | 'time_optimization' | 'general';
  title: string;
  description: string;
  confidence: number; // 0-100
  impact: 'low' | 'medium' | 'high';
  actionable: boolean;
  action?: {
    label: string;
    url?: string;
  };
  createdAt: Date;
  validUntil?: Date;
}

export interface RevenuePrediction {
  period: 'day' | 'week' | 'month';
  predictedAmount: number;
  confidence: number;
  trend: 'up' | 'down' | 'stable';
  factors: string[];
  comparison: {
    vsLastPeriod: number; // pourcentage
    vsAverage: number; // pourcentage
  };
}

export interface RouteRecommendation {
  id: string;
  area: string;
  timeSlot: {
    start: string; // HH:mm
    end: string; // HH:mm
  };
  estimatedRides: number;
  estimatedRevenue: number;
  popularity: number; // 0-100
  reason: string;
  tips: string[];
}

export interface OptimalTimeSlot {
  dayOfWeek: number; // 0-6 (0 = dimanche)
  hour: number; // 0-23
  demand: number; // 0-100
  averageRevenue: number;
  ridesCount: number;
  efficiency: number; // revenue/hour
}

export interface AIChatContext {
  driverId: string;
  recentRides: number;
  currentEarnings: number;
  conversationHistory: AIChatMessage[];
}

export interface AIChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface AIAnalysis {
  summary: string;
  insights: AIInsight[];
  recommendations: string[];
  charts?: AIChartData[];
}

export interface AIChartData {
  type: 'line' | 'bar' | 'pie';
  title: string;
  data: any[];
  xKey?: string;
  yKey?: string;
}