"use client";

import { Card } from "@/components/ui/card";
import { Earning } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";

interface PaymentsTableProps {
  earnings: Earning[];
}

export default function PaymentsTable({ earnings }: PaymentsTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100";
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100";
      case "overdue":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100";
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Montant
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Commission
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Net
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Statut
              </th>
              <th className="px-6 py-3 text-left font-medium text-gray-700 dark:text-gray-300">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {earnings.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-4 text-center text-gray-600 dark:text-gray-400"
                >
                  Aucun paiement
                </td>
              </tr>
            ) : (
              earnings.map((earning) => (
                <tr
                  key={earning.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-900"
                >
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {formatCurrency(earning.amount)}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {formatCurrency(earning.commission)}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {formatCurrency(earning.netAmount)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(earning.status)}`}
                    >
                      {earning.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {formatDate(earning.createdAt)}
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
