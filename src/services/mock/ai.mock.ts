// src/services/mock/ai.mock.ts

import {
  AIInsight,
  RevenuePrediction,
  RouteRecommendation,
  OptimalTimeSlot,
  AIAnalysis,
} from '@/types';
import { generateId } from '@/lib/utils';

/**
 * Service de données mock pour l'IA
 */

export const MOCK_AI_INSIGHTS: AIInsight[] = [
  {
    id: generateId(),
    type: 'revenue_prediction',
    title: 'Augmentation des revenus prévue',
    description: 'Basé sur vos performances et les tendances du marché, vos revenus devraient augmenter de 18% cette semaine.',
    confidence: 87,
    impact: 'high',
    actionable: true,
    action: {
      label: 'Voir les prévisions',
      url: '/dashboard/ai-insights',
    },
    createdAt: new Date(),
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    type: 'route_recommendation',
    title: 'Zone à forte demande',
    description: 'La zone Almadies montre une forte demande entre 18h et 22h. Nous recommandons de vous y positionner.',
    confidence: 92,
    impact: 'high',
    actionable: true,
    action: {
      label: 'Voir les zones',
    },
    createdAt: new Date(),
    validUntil: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    type: 'time_optimization',
    title: 'Optimisez vos horaires',
    description: 'Vos meilleures performances sont entre 18h-21h. Concentrez-vous sur ces heures pour maximiser vos revenus.',
    confidence: 85,
    impact: 'medium',
    actionable: true,
    createdAt: new Date(),
  },
];

export const MOCK_REVENUE_PREDICTION: RevenuePrediction = {
  period: 'week',
  predictedAmount: 185000,
  confidence: 87,
  trend: 'up',
  factors: [
    'Augmentation de la demande le week-end',
    'Vos performances sont au-dessus de la moyenne',
    'Événements prévus dans votre zone',
  ],
  comparison: {
    vsLastPeriod: 18,
    vsAverage: 12,
  },
};

export const MOCK_ROUTE_RECOMMENDATIONS: RouteRecommendation[] = [
  {
    id: generateId(),
    area: 'Almadies',
    timeSlot: { start: '18:00', end: '22:00' },
    estimatedRides: 12,
    estimatedRevenue: 42000,
    popularity: 95,
    reason: 'Forte concentration de restaurants et vie nocturne',
    tips: [
      'Positionnez-vous près des restaurants populaires',
      'La demande pic à 20h',
      'Acceptez les courses longue distance vers Ouakam',
    ],
  },
  {
    id: generateId(),
    area: 'Plateau',
    timeSlot: { start: '08:00', end: '10:00' },
    estimatedRides: 15,
    estimatedRevenue: 38000,
    popularity: 88,
    reason: 'Heure de pointe bureau - forte demande professionnelle',
    tips: [
      'Concentrez-vous sur les quartiers résidentiels à 7h30',
      'Beaucoup de courses vers les bureaux',
      'Évitez les embouteillages de l\'Avenue Pompidou',
    ],
  },
  {
    id: generateId(),
    area: 'Mermoz',
    timeSlot: { start: '12:00', end: '14:00' },
    estimatedRides: 8,
    estimatedRevenue: 22000,
    popularity: 72,
    reason: 'Pause déjeuner - trajets vers restaurants',
    tips: [
      'Courses courtes mais fréquentes',
      'Bonne opportunité pour les pourboires',
    ],
  },
];

export const MOCK_OPTIMAL_TIME_SLOTS: OptimalTimeSlot[] = [
  { dayOfWeek: 1, hour: 8, demand: 85, averageRevenue: 3200, ridesCount: 4, efficiency: 12800 },
  { dayOfWeek: 1, hour: 18, demand: 92, averageRevenue: 3800, ridesCount: 5, efficiency: 19000 },
  { dayOfWeek: 1, hour: 20, demand: 88, averageRevenue: 4200, ridesCount: 4, efficiency: 16800 },
  { dayOfWeek: 5, hour: 18, demand: 95, averageRevenue: 4500, ridesCount: 6, efficiency: 27000 },
  { dayOfWeek: 5, hour: 22, demand: 90, averageRevenue: 5000, ridesCount: 5, efficiency: 25000 },
  { dayOfWeek: 6, hour: 14, demand: 78, averageRevenue: 3500, ridesCount: 5, efficiency: 17500 },
  { dayOfWeek: 6, hour: 20, demand: 98, averageRevenue: 5500, ridesCount: 7, efficiency: 38500 },
];

export function generateAIAnalysis(driverData: {
  recentRides: number;
  totalEarnings: number;
  rating: number;
}): AIAnalysis {
  const { recentRides, totalEarnings, rating } = driverData;
  
  const insights: AIInsight[] = [];
  
  // Analyse de performance
  if (rating >= 4.8) {
    insights.push({
      id: generateId(),
      type: 'general',
      title: 'Excellente performance',
      description: `Votre note de ${rating} est supérieure de 12% à la moyenne. Continuez ainsi!`,
      confidence: 95,
      impact: 'medium',
      actionable: false,
      createdAt: new Date(),
    });
  }
  
  // Analyse de revenus
  if (totalEarnings > 150000) {
    insights.push({
      id: generateId(),
      type: 'revenue_prediction',
      title: 'Objectif mensuel en bonne voie',
      description: 'À ce rythme, vous dépasserez vos objectifs mensuels de 15%',
      confidence: 88,
      impact: 'high',
      actionable: true,
      action: {
        label: 'Voir les statistiques',
      },
      createdAt: new Date(),
    });
  }
  
  // Recommandations
  insights.push(...MOCK_AI_INSIGHTS.slice(0, 2));
  
  return {
    summary: `Analyse basée sur ${recentRides} courses récentes et ${totalEarnings.toLocaleString()} FCFA de revenus`,
    insights,
    recommendations: [
      'Concentrez-vous sur les heures de forte demande (18h-21h)',
      'Positionnez-vous dans les zones recommandées',
      'Maintenez votre excellent niveau de service',
    ],
    charts: [
      {
        type: 'line',
        title: 'Tendance des revenus',
        data: [],
      },
    ],
  };
}

export async function simulateAIChatResponse(message: string): Promise<string> {
  // Simulation d'un délai réseau
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('revenu') || lowerMessage.includes('gagner')) {
    return "D'après l'analyse de vos données, je vous recommande de vous concentrer sur les heures de 18h à 21h, qui génèrent en moyenne 32% de revenus supplémentaires. Les zones Almadies et Plateau sont particulièrement rentables durant ces créneaux.";
  }
  
  if (lowerMessage.includes('zone') || lowerMessage.includes('où')) {
    return "Les meilleures zones actuellement sont : 1) Almadies (18h-22h) avec une demande de 95%, 2) Plateau (8h-10h) pour les trajets professionnels, et 3) Mermoz (12h-14h) pour les déjeuners. Je vous recommande de commencer par Almadies en soirée.";
  }
  
  if (lowerMessage.includes('conseil') || lowerMessage.includes('améliorer')) {
    return "Voici mes conseils personnalisés : 1) Votre note de 4.9 est excellente, continuez! 2) Acceptez plus de courses longue distance le soir (meilleure rentabilité). 3) Positionnez-vous 15 min avant les heures de pointe. 4) Les vendredis soirs sont vos meilleurs moments (+45% de revenus).";
  }
  
  if (lowerMessage.includes('optimiser') || lowerMessage.includes('horaire')) {
    return "Pour optimiser vos horaires : concentrez 60% de votre temps sur 18h-21h (rentabilité maximale), démarrez à 7h30 les jours de semaine pour capter la demande matinale, et travaillez les vendredis/samedis soirs qui représentent 35% de vos meilleurs revenus.";
  }
  
  return "Je suis votre assistant IA pour optimiser vos revenus VTC. Je peux vous conseiller sur les meilleures zones, horaires, et stratégies basées sur l'analyse de vos performances. Que souhaitez-vous savoir ?";
}

export function getTopPerformingHours(): OptimalTimeSlot[] {
  return MOCK_OPTIMAL_TIME_SLOTS
    .sort((a, b) => b.efficiency - a.efficiency)
    .slice(0, 5);
}

export function getPredictionForPeriod(
  period: 'day' | 'week' | 'month'
): RevenuePrediction {
  const multipliers = { day: 1, week: 7, month: 30 };
  const baseAmount = 25000;
  
  return {
    period,
    predictedAmount: baseAmount * multipliers[period],
    confidence: 85 + Math.floor(Math.random() * 10),
    trend: Math.random() > 0.3 ? 'up' : 'stable',
    factors: [
      'Tendances historiques',
      'Demande saisonnière',
      'Vos performances récentes',
    ],
    comparison: {
      vsLastPeriod: Math.floor(Math.random() * 20) - 5,
      vsAverage: Math.floor(Math.random() * 15),
    },
  };
}