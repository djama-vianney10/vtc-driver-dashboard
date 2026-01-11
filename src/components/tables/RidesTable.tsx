"use client";

import { Card } from "@/components/ui/card";
import { Ride } from "@/types";
import { formatCurrency, formatDistance, formatDuration } from "@/lib/utils";

interface RidesTableProps {
  rides: Ride[];
}

export default function RidesTable({ rides }: RidesTableProps) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Client
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Distance
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Durée
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Prix
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Statut
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {rides.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-4 text-center text-gray-600 dark:text-gray-400"
                >
                  Aucune course
                </td>
              </tr>
            ) : (
              rides.map((ride) => (
                <tr
                  key={ride.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-900"
                >
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {ride.customerName}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {formatDistance(ride.distance)}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {formatDuration(ride.duration)}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {formatCurrency(ride.price)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-100">
                      {ride.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
