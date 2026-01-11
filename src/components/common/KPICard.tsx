"use client";

import { Card } from "@/components/ui/card";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  DollarSign,
  Star,
  Bell,
} from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon?: string;
  color?: "blue" | "green" | "yellow" | "red";
}

export default function KPICard({
  title,
  value,
  trend,
  icon = "Activity",
  color = "blue",
}: KPICardProps) {
  const colorClasses = {
    blue: "bg-blue-50/50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400",
    green: "bg-green-50/50 dark:bg-green-950/50 text-green-600 dark:text-green-400",
    yellow: "bg-yellow-50/50 dark:bg-yellow-950/50 text-yellow-600 dark:text-yellow-400",
    red: "bg-red-50/50 dark:bg-red-950/50 text-red-600 dark:text-red-400",
  };

  const iconMap: Record<string, React.ReactNode> = {
    Activity: <Activity className="h-6 w-6" />,
    DollarSign: <DollarSign className="h-6 w-6" />,
    Star: <Star className="h-6 w-6" />,
    Bell: <Bell className="h-6 w-6" />,
  };

  return (
    <Card
      className={`
        p-6
        bg-white/70 dark:bg-gray-950/70
        backdrop-blur-2xl backdrop-saturate-150
        border border-white/20 dark:border-white/10
        shadow-lg
        rounded-xl
        transition-all
        hover:scale-[1.02] hover:shadow-2xl
      `}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {value}
          </p>
          {trend && (
            <div className="flex items-center gap-1">
              {trend.isPositive ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600" />
              )}
              <span
                className={`text-xs font-medium ${
                  trend.isPositive ? "text-green-600" : "text-red-600"
                }`}
              >
                {trend.isPositive ? "+" : "-"}
                {trend.value}%
              </span>
            </div>
          )}
        </div>
        <div className={`rounded-lg p-3 ${colorClasses[color]}`}>
          {iconMap[icon]}
        </div>
      </div>
    </Card>
  );
}
