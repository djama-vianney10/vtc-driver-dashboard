"use client";

import { Card } from "@/components/ui/card";

interface PerformanceChartProps {
  data: any;
}

export default function PerformanceChart({ data }: PerformanceChartProps) {
  if (!data) {
    return (
      <Card className="p-6">
        <p className="text-gray-600 dark:text-gray-400">
          Aucune donnée disponible
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="mb-6 text-lg font-semibold text-gray-900 dark:text-white">
        Performance
      </h3>
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {data.total || 0}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Complétées</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {data.completed || 0}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Annulées</p>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">
            {data.cancelled || 0}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Distance moy
          </p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {(data.averageDistance || 0).toFixed(1)} km
          </p>
        </div>
      </div>
    </Card>
  );
}
