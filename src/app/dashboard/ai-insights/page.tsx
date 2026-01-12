// src/app/dashboard/ai-insights/page.tsx

"use client";

import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Brain,
  MapPin,
  Clock,
  Sparkles,
  Target,
  MessageCircle,
  Send,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  LightbulbIcon,
  RefreshCw,
} from "lucide-react";
import {
  MOCK_AI_INSIGHTS,
  MOCK_REVENUE_PREDICTION,
  MOCK_ROUTE_RECOMMENDATIONS,
  simulateAIChatResponse,
  generateAIAnalysis,
  getTopPerformingHours,
} from "@/services/mock/ai.mock";
import { useRides } from "@/features/rides/hooks/useRides";
import { useEarnings } from "@/features/earnings/hooks/useEarnings";
import { AIInsight, AIChatMessage } from "@/types";
import DashboardSkeleton from "@/components/common/DashboardSkeleton";
import { formatCurrency } from "@/lib/utils";

export default function AIInsightsPage() {
  const { rides, loading: ridesLoading, getStats } = useRides();
  const { loading: earningsLoading, getSummary } = useEarnings();
  
  const [insights, setInsights] = useState<AIInsight[]>(MOCK_AI_INSIGHTS);
  const [chatMessages, setChatMessages] = useState<AIChatMessage[]>([
    {
      role: "assistant",
      content: "Bonjour ! Je suis votre assistant IA. Comment puis-je vous aider à optimiser vos revenus aujourd'hui ?",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const stats = useMemo(() => getStats(), [getStats]);
  const summary = useMemo(() => getSummary("month"), [getSummary]);

  const analysis = useMemo(() => {
    if (!ridesLoading && !earningsLoading) {
      return generateAIAnalysis({
        recentRides: rides.length,
        totalEarnings: summary.totalGross,
        rating: stats.averageRating,
      });
    }
    return null;
  }, [ridesLoading, earningsLoading, rides, summary, stats]);

  const topHours = useMemo(() => getTopPerformingHours(), []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: AIChatMessage = {
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    try {
      const response = await simulateAIChatResponse(inputMessage);
      const aiMessage: AIChatMessage = {
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleRefresh = async () => {
  setIsRefreshing(true);

  await new Promise((resolve) => setTimeout(resolve, 1000));

  setInsights([...MOCK_AI_INSIGHTS].sort(() => Math.random() - 0.5));

  setIsRefreshing(false);
};



  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <ArrowUpRight className="text-green-500" size={20} />;
      case "down":
        return <ArrowDownRight className="text-red-500" size={20} />;
      default:
        return <Minus className="text-gray-500" size={20} />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "border-l-red-500 bg-red-50 dark:bg-red-900/10";
      case "medium":
        return "border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/10";
      default:
        return "border-l-blue-500 bg-blue-50 dark:bg-blue-900/10";
    }
  };

  const getDayName = (day: number) => {
    const days = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
    return days[day];
  };

  if (ridesLoading || earningsLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
            IA Insights
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
            Analyses et prédictions alimentées par l'intelligence artificielle
          </p>
        </div>

        <Button
          onClick={handleRefresh}
          variant="outline"
          size="sm"
          disabled={isRefreshing}
          className="w-full sm:w-auto"
        >
          <RefreshCw
            size={16}
            className={`mr-2 ${isRefreshing ? "animate-spin" : ""}`}
          />
          Actualiser
        </Button>
      </div>

    {analysis && (
  <Card className="p-4 sm:p-6 border-l-4 border-l-indigo-500 bg-indigo-50 dark:bg-indigo-900/20">
    <div className="flex items-start gap-3">
      <Brain className="text-indigo-600 dark:text-indigo-400 mt-1" size={22} />
      <div className="space-y-2">
        <h3 className="text-sm sm:text-base font-semibold text-indigo-900 dark:text-indigo-300">
          Analyse IA globale
        </h3>

        <p className="text-xs sm:text-sm text-indigo-800 dark:text-indigo-400">
          {analysis.summary}
        </p>s

        <p className="text-xs sm:text-sm text-indigo-700 dark:text-indigo-300">
          <strong>Recommandation :</strong> {analysis.recommendations}
        </p>
      </div>
    </div>
  </Card>
)}


      {/* Prédiction de revenus */}
      <Card className="p-4 sm:p-6 bg-gradient-to-br from-blue-500 to-purple-600 text-white">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
            <Sparkles size={24} />
          </div>
          {getTrendIcon(MOCK_REVENUE_PREDICTION.trend)}
        </div>
        
        <h2 className="text-lg sm:text-xl font-semibold mb-2">
          Prédiction de revenus
        </h2>
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-3xl sm:text-4xl font-bold">
            {formatCurrency(MOCK_REVENUE_PREDICTION.predictedAmount)}
          </span>
          <span className="text-sm opacity-90">cette semaine</span>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${MOCK_REVENUE_PREDICTION.confidence}%` }}
            />
          </div>
          <span className="text-sm font-medium">{MOCK_REVENUE_PREDICTION.confidence}%</span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <p className="opacity-90 mb-1">vs. semaine dernière</p>
            <p className="text-lg font-bold">
              +{MOCK_REVENUE_PREDICTION.comparison.vsLastPeriod}%
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
            <p className="opacity-90 mb-1">vs. moyenne</p>
            <p className="text-lg font-bold">
              +{MOCK_REVENUE_PREDICTION.comparison.vsAverage}%
            </p>
          </div>
        </div>
      </Card>

      {/* Insights IA */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Insights personnalisés
        </h2>
        <div className="grid gap-3 sm:gap-4 grid-cols-1 lg:grid-cols-2">
          {insights.map((insight) => (
            <Card
              key={insight.id}
              className={`p-4 sm:p-5 border-l-4 ${getImpactColor(insight.impact)}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">
                    <Brain className="text-purple-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                      {insight.title}
                    </h3>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Confiance: {insight.confidence}%
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                {insight.description}
              </p>

              {insight.actionable && insight.action && (
                <Button size="sm" variant="outline" className="w-full sm:w-auto text-xs">
                  {insight.action.label}
                  <Target size={14} className="ml-2" />
                </Button>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Tabs: Zones recommandées & Horaires optimaux & Chat IA */}
      <Tabs defaultValue="zones" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-auto">
          <TabsTrigger value="zones" className="text-xs sm:text-sm px-2 py-2">
            <MapPin size={16} className="mr-0 sm:mr-2" />
            <span className="hidden sm:inline">Zones</span>
          </TabsTrigger>
          <TabsTrigger value="hours" className="text-xs sm:text-sm px-2 py-2">
            <Clock size={16} className="mr-0 sm:mr-2" />
            <span className="hidden sm:inline">Horaires</span>
          </TabsTrigger>
          <TabsTrigger value="chat" className="text-xs sm:text-sm px-2 py-2">
            <MessageCircle size={16} className="mr-0 sm:mr-2" />
            <span className="hidden sm:inline">Chat IA</span>
          </TabsTrigger>
        </TabsList>

        {/* Zones recommandées */}
        <TabsContent value="zones" className="space-y-4 mt-4">
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
            {MOCK_ROUTE_RECOMMENDATIONS.map((route) => (
              <Card key={route.id} className="p-4 sm:p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                      <MapPin className="text-green-600 dark:text-green-400" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-base sm:text-lg">
                        {route.area}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        {route.timeSlot.start} - {route.timeSlot.end}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500 dark:text-gray-400">Popularité</div>
                    <div className="text-lg font-bold text-purple-600">{route.popularity}%</div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 mb-3">
                  <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                    {route.reason}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="text-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-xs text-gray-600 dark:text-gray-400">Courses</div>
                    <div className="text-lg sm:text-xl font-bold text-blue-600">
                      ~{route.estimatedRides}
                    </div>
                  </div>
                  <div className="text-center p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-xs text-gray-600 dark:text-gray-400">Revenus</div>
                    <div className="text-sm sm:text-base font-bold text-green-600">
                      {formatCurrency(route.estimatedRevenue)}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <LightbulbIcon size={14} className="text-yellow-500 flex-shrink-0" />
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      Conseils:
                    </span>
                  </div>
                  <ul className="space-y-1 ml-6">
                    {route.tips.map((tip, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 list-disc">
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Horaires optimaux */}
        <TabsContent value="hours" className="space-y-4 mt-4">
          <Card className="p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Vos meilleurs créneaux horaires
            </h3>
            <div className="space-y-3">
              {topHours.map((slot, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3 sm:p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm sm:text-base">
                    {idx + 1}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                        {getDayName(slot.dayOfWeek)} - {slot.hour}h
                      </span>
                      <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full">
                        Demande: {slot.demand}%
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                      {slot.ridesCount} courses · Moy: {formatCurrency(slot.averageRevenue)}
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="text-base sm:text-lg font-bold text-green-600 dark:text-green-400">
                      {formatCurrency(slot.efficiency)}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">/ heure</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 sm:p-6 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
            <div className="flex items-start gap-3">
              <Zap className="text-purple-600 dark:text-purple-400 flex-shrink-0 mt-1" size={20} />
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-purple-900 dark:text-purple-300 mb-2">
                  Conseil d'optimisation
                </h3>
                <p className="text-xs sm:text-sm text-purple-800 dark:text-purple-400">
                  Concentrez 60% de votre temps sur ces créneaux pour maximiser vos revenus.
                  Les vendredis et samedis soirs représentent à eux seuls 35% de vos meilleures performances.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Chat IA */}
        <TabsContent value="chat" className="mt-4">
          <Card className="p-0 overflow-hidden">
            {/* Messages */}
            <div className="h-[400px] sm:h-[500px] overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] p-3 rounded-lg ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700"
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <span className="text-xs opacity-70 mt-1 block">
                      {msg.timestamp.toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 rounded-lg">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Posez une question à l'IA..."
                  className="flex-1 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isTyping}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Send size={18} />
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}