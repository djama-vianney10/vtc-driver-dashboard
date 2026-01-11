// src/app/dashboard/rides/page.tsx

"use client";

import { useState, useMemo } from "react";
import { useRides } from "@/features/rides/hooks/useRides";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Car,
  MapPin,
  Clock,
  Star,
  TrendingUp,
  Search,
  CheckCircle,
  Activity,
} from "lucide-react";
import { formatCurrency, formatDistance, formatDuration, getTimeAgo } from "@/lib/utils";
import { Ride, RideStatus } from "@/types";
import DashboardSkeleton from "@/components/common/DashboardSkeleton";

export default function RidesPage() {
  const { rides, loading, getStats, getActiveRides, getCompletedRides } = useRides();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<RideStatus | "all">("all");
  
  const stats = getStats();
  const activeRides = getActiveRides();
  const completedRides = getCompletedRides();

  // Filtrer les courses
  const filteredRides = useMemo(() => {
    return rides.filter((ride) => {
      const matchesSearch = ride.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ride.pickupLocation.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ride.dropoffLocation.address.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === "all" || ride.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [rides, searchTerm, statusFilter]);

  const getStatusBadge = (status: RideStatus) => {
    const badges = {
      pending: { label: "En attente", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100" },
      accepted: { label: "Acceptée", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100" },
      in_progress: { label: "En cours", color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100" },
      completed: { label: "Terminée", color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" },
      cancelled: { label: "Annulée", color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100" },
    };
    
    const badge = badges[status];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.color}`}>
        {badge.label}
      </span>
    );
  };

  const RideCard = ({ ride }: { ride: Ride }) => (
    <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <Car className="text-blue-600 dark:text-blue-400" size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {ride.customerName}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {getTimeAgo(ride.requestedAt)}
            </p>
          </div>
        </div>
        {getStatusBadge(ride.status)}
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-start gap-2">
          <MapPin className="text-green-500 mt-0.5 flex-shrink-0" size={16} />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {ride.pickupLocation.address}
          </span>
        </div>
        <div className="flex items-start gap-2">
          <MapPin className="text-red-500 mt-0.5 flex-shrink-0" size={16} />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {ride.dropoffLocation.address}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <Clock size={14} />
            {formatDuration(ride.duration || ride.estimatedDuration)}
          </span>
          <span>{formatDistance(ride.distance)}</span>
          {ride.rating && (
            <span className="flex items-center gap-1">
              <Star size={14} className="text-yellow-500 fill-yellow-500" />
              {ride.rating}
            </span>
          )}
        </div>
        <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
          {formatCurrency(ride.price)}
        </span>
      </div>
    </Card>
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Mes Courses
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Gérez et suivez toutes vos courses
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="text-blue-600" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Courses</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.total}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="text-green-600" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Terminées</p>
              <p className="text-2xl font-bold text-green-600">
                {stats.completed}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <Star className="text-yellow-600" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Note Moyenne</p>
              <p className="text-2xl font-bold text-yellow-600">
                {stats.averageRating.toFixed(1)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-purple-600" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Revenus</p>
              <p className="text-2xl font-bold text-purple-600">
                {formatCurrency(stats.totalEarnings)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filtres */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher par nom, lieu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">Tous les statuts</option>
            <option value="in_progress">En cours</option>
            <option value="completed">Terminées</option>
            <option value="cancelled">Annulées</option>
          </select>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">
            Toutes ({filteredRides.length})
          </TabsTrigger>
          <TabsTrigger value="active">
            En cours ({activeRides.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Historique ({completedRides.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredRides.length === 0 ? (
            <Card className="p-12 text-center">
              <Car className="mx-auto mb-4 text-gray-400" size={48} />
              <p className="text-gray-600 dark:text-gray-400">
                Aucune course trouvée
              </p>
            </Card>
          ) : (
            <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
              {filteredRides.map((ride) => (
                <RideCard key={ride.id} ride={ride} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
            {activeRides.map((ride) => (
              <RideCard key={ride.id} ride={ride} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
            {completedRides.map((ride) => (
              <RideCard key={ride.id} ride={ride} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}