"use client";

import { Card } from "@/components/ui/card";
import { Earning } from "@/types";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { generateEarningsChartData } from "@/services/mock/earnings.mock";

interface EarningsChartProps {
  data: Earning[];
}

export default function EarningsChart({ data }: EarningsChartProps) {
  const chartData = generateEarningsChartData(data, 7);

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
        Revenus (7 derniers jours)
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="gross" stroke="#3b82f6" name="Brut" />
          <Line type="monotone" dataKey="net" stroke="#10b981" name="Net" />
          <Line
            type="monotone"
            dataKey="tips"
            stroke="#f59e0b"
            name="Pourboires"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
