"use client";

import { Card } from "@/components/ui/card";
import { Ride } from "@/types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface RidesChartProps {
  data: Ride[];
}

export default function RidesChart({ data }: RidesChartProps) {
  const statuses = [
    "completed",
    "in_progress",
    "accepted",
    "pending",
    "cancelled",
  ];
  const chartData = statuses.map((status) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    count: data.filter((r) => r.status === status).length,
  }));

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
        Statut des courses
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
