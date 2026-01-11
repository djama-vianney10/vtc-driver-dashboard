// src/services/mock/earnings.mock.ts

import {
  Earning,
  EarningSummary,
  EarningsChartData,
  PaymentStatus,
} from "@/types";
import { generateId } from "@/lib/utils";
import { COMMISSION_RATE } from "@/lib/constants";

/**
 * Service de données mock pour les recettes
 */

export const MOCK_EARNINGS: Earning[] = [
  {
    id: generateId(),
    driverId: "driver_1",
    rideId: "ride_1",
    amount: 2500,
    commission: 2500 * COMMISSION_RATE,
    netAmount: 2500 * (1 - COMMISSION_RATE),
    tips: 500,
    status: "paid",
    method: "wave",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    paidAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    driverId: "driver_1",
    rideId: "ride_2",
    amount: 4200,
    commission: 4200 * COMMISSION_RATE,
    netAmount: 4200 * (1 - COMMISSION_RATE),
    status: "pending",
    method: "bank_transfer",
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    driverId: "driver_1",
    rideId: "ride_3",
    amount: 1800,
    commission: 1800 * COMMISSION_RATE,
    netAmount: 1800 * (1 - COMMISSION_RATE),
    status: "pending",
    method: "wave",
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    driverId: "driver_1",
    rideId: "ride_4",
    amount: 3500,
    commission: 3500 * COMMISSION_RATE,
    netAmount: 3500 * (1 - COMMISSION_RATE),
    status: "overdue",
    method: "wave",
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

export function generateMockEarnings(count: number = 30): Earning[] {
  const earnings: Earning[] = [...MOCK_EARNINGS];
  const statuses: PaymentStatus[] = [
    "paid",
    "paid",
    "paid",
    "pending",
    "overdue",
  ];

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 30);
    const amount = Math.round((Math.random() * 5000 + 1500) / 100) * 100;
    const status = statuses[Math.floor(Math.random() * statuses.length)]!;
    const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

    const methods = ["wave", "bank_transfer", "cash"];
    const method = methods[Math.floor(Math.random() * methods.length)]!;

    earnings.push({
      id: generateId(),
      driverId: "driver_1",
      rideId: `ride_${i + 10}`,
      amount,
      commission: amount * COMMISSION_RATE,
      netAmount: amount * (1 - COMMISSION_RATE),
      tips: Math.random() > 0.7 ? Math.floor(Math.random() * 1000) : undefined,
      status: status,
      method: method as any,
      createdAt,
      paidAt:
        status === "paid"
          ? new Date(createdAt.getTime() + 2 * 24 * 60 * 60 * 1000)
          : undefined,
      dueDate: new Date(createdAt.getTime() + 7 * 24 * 60 * 60 * 1000),
    });
  }

  return earnings.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function calculateEarningsSummary(
  earnings: Earning[],
  period: "day" | "week" | "month" | "year"
): EarningSummary {
  const now = new Date();
  const filtered = earnings.filter((e) => {
    const daysDiff =
      (now.getTime() - e.createdAt.getTime()) / (1000 * 60 * 60 * 24);
    switch (period) {
      case "day":
        return daysDiff < 1;
      case "week":
        return daysDiff < 7;
      case "month":
        return daysDiff < 30;
      case "year":
        return daysDiff < 365;
      default:
        return true;
    }
  });

  const totalGross = filtered.reduce((sum, e) => sum + e.amount, 0);
  const totalCommission = filtered.reduce((sum, e) => sum + e.commission, 0);
  const totalNet = filtered.reduce((sum, e) => sum + e.netAmount, 0);
  const totalTips = filtered.reduce((sum, e) => sum + (e.tips || 0), 0);
  const totalPaid = filtered
    .filter((e) => e.status === "paid")
    .reduce((sum, e) => sum + e.amount, 0);
  const totalPending = filtered
    .filter((e) => e.status === "pending")
    .reduce((sum, e) => sum + e.amount, 0);
  const totalOverdue = filtered
    .filter((e) => e.status === "overdue")
    .reduce((sum, e) => sum + e.amount, 0);

  return {
    period,
    totalGross,
    totalCommission,
    totalNet,
    totalTips,
    totalPaid,
    totalPending,
    totalOverdue,
    ridesCount: filtered.length,
    averagePerRide: filtered.length > 0 ? totalGross / filtered.length : 0,
  };
}

export function generateEarningsChartData(
  earnings: Earning[],
  days: number = 7
): EarningsChartData[] {
  const data: {
    [key: string]: { gross: number; net: number; tips: number; rides: number };
  } = {};
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toLocaleDateString("fr-FR", {
      month: "short",
      day: "numeric",
    });
    data[dateStr] = { gross: 0, net: 0, tips: 0, rides: 0 };
  }

  earnings.forEach((e) => {
    const dateStr = e.createdAt.toLocaleDateString("fr-FR", {
      month: "short",
      day: "numeric",
    });
    if (data[dateStr]) {
      data[dateStr].gross += e.amount;
      data[dateStr].net += e.netAmount;
      data[dateStr].tips += e.tips || 0;
      data[dateStr].rides += 1;
    }
  });

  return Object.entries(data).map(([date, values]) => ({
    date,
    gross: Math.round(values.gross),
    net: Math.round(values.net),
    tips: Math.round(values.tips),
    rides: values.rides,
  }));
}
