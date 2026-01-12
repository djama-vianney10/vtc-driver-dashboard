// src/services/mock/rides.mock.ts

import { Ride, RideStatus } from "@/types";
import { generateId } from "@/lib/utils";

/**
 * Service de données mock pour les courses - Côte d'Ivoire
 */

const ABIDJAN_LOCATIONS = [
  { address: "Plateau, Abidjan", lat: 5.3199, lng: -4.0156, city: "Abidjan" },
  { address: "Cocody, Abidjan", lat: 5.3536, lng: -3.9788, city: "Abidjan" },
  { address: "Marcory, Abidjan", lat: 5.2864, lng: -3.9839, city: "Abidjan" },
  { address: "Treichville, Abidjan", lat: 5.2894, lng: -4.0083, city: "Abidjan" },
  { address: "Yopougon, Abidjan", lat: 5.3364, lng: -4.0881, city: "Abidjan" },
  { address: "Adjamé, Abidjan", lat: 5.3564, lng: -4.0239, city: "Abidjan" },
  { address: "Abobo, Abidjan", lat: 5.4236, lng: -4.0208, city: "Abidjan" },
  { address: "Koumassi, Abidjan", lat: 5.3139, lng: -3.9464, city: "Abidjan" },
  { address: "Port-Bouët, Abidjan", lat: 5.2564, lng: -3.9264, city: "Abidjan" },
  { address: "Attécoubé, Abidjan", lat: 5.3444, lng: -4.0456, city: "Abidjan" },
  { address: "Angré, Abidjan", lat: 5.3736, lng: -3.9586, city: "Abidjan" },
  { address: "Riviera, Abidjan", lat: 5.3628, lng: -3.9814, city: "Abidjan" },
  { address: "Deux Plateaux, Abidjan", lat: 5.3728, lng: -4.0011, city: "Abidjan" },
  { address: "Zone 4, Marcory", lat: 5.2764, lng: -3.9739, city: "Abidjan" },
  { address: "Bingerville", lat: 5.3556, lng: -3.8978, city: "Bingerville" },
];

const BOUAKE_LOCATIONS = [
  { address: "Centre-ville, Bouaké", lat: 7.6906, lng: -5.0300, city: "Bouaké" },
  { address: "Koko, Bouaké", lat: 7.7056, lng: -5.0200, city: "Bouaké" },
  { address: "Commerce, Bouaké", lat: 7.6856, lng: -5.0350, city: "Bouaké" },
  { address: "Air France, Bouaké", lat: 7.7006, lng: -5.0250, city: "Bouaké" },
];

const YAMOUSSOUKRO_LOCATIONS = [
  { address: "Centre-ville, Yamoussoukro", lat: 6.8206, lng: -5.2767, city: "Yamoussoukro" },
  { address: "Basilique, Yamoussoukro", lat: 6.8106, lng: -5.2867, city: "Yamoussoukro" },
  { address: "Habitat, Yamoussoukro", lat: 6.8256, lng: -5.2717, city: "Yamoussoukro" },
];

const SAN_PEDRO_LOCATIONS = [
  { address: "Centre-ville, San-Pedro", lat: 4.7489, lng: -6.6364, city: "San-Pedro" },
  { address: "Port, San-Pedro", lat: 4.7389, lng: -6.6464, city: "San-Pedro" },
];

const KORHOGO_LOCATIONS = [
  { address: "Centre-ville, Korhogo", lat: 9.4581, lng: -5.6297, city: "Korhogo" },
  { address: "Marché, Korhogo", lat: 9.4531, lng: -5.6347, city: "Korhogo" },
];

const DALOA_LOCATIONS = [
  { address: "Centre-ville, Daloa", lat: 6.8769, lng: -6.4503, city: "Daloa" },
  { address: "Marché, Daloa", lat: 6.8719, lng: -6.4553, city: "Daloa" },
];

// Combiner toutes les localisations
const ALL_LOCATIONS = [
  ...ABIDJAN_LOCATIONS,
  ...BOUAKE_LOCATIONS,
  ...YAMOUSSOUKRO_LOCATIONS,
  ...SAN_PEDRO_LOCATIONS,
  ...KORHOGO_LOCATIONS,
  ...DALOA_LOCATIONS,
];

const CUSTOMER_NAMES = [
  "Kouadio Yao",
  "Adjoua Boni",
  "Kouassi N'Guessan",
  "Akissi Koné",
  "Koffi Touré",
  "Aya Traoré",
  "Moussa Ouattara",
  "Mariame Diabaté",
  "Serge Bamba",
  "Aminata Coulibaly",
  "Jean-Marc Gnagne",
  "Fatou Sangaré",
  "Arsène Gouali",
  "Bintou Doumbia",
  "Christian Soro",
  "Rokia Cissé",
  "Hermann Konan",
  "Aïcha Fofana",
  "Didier Drogba",
  "Nathalie Yamousso",
];

export const MOCK_RIDES: Ride[] = [
  {
    id: generateId(),
    customerId: "cust_1",
    customerName: "Kouadio Yao",
    customerPhone: "+225 07 12 34 56 78",
    driverId: "driver_1",
    pickupLocation: ABIDJAN_LOCATIONS[0]!,
    dropoffLocation: ABIDJAN_LOCATIONS[1]!,
    distance: 6.5,
    duration: 22,
    estimatedDuration: 20,
    price: 3500,
    type: "standard",
    status: "completed",
    paymentMethod: "wave",
    paymentStatus: "paid",
    requestedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    acceptedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 30000),
    startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 5 * 60000),
    completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 27 * 60000),
    rating: 5,
    comment: "Excellent service, très professionnel !",
    tips: 500,
  },
  {
    id: generateId(),
    customerId: "cust_2",
    customerName: "Adjoua Boni",
    customerPhone: "+225 05 23 45 67 89",
    driverId: "driver_1",
    pickupLocation: ABIDJAN_LOCATIONS[2]!,
    dropoffLocation: ABIDJAN_LOCATIONS[8]!,
    distance: 8.2,
    duration: 28,
    estimatedDuration: 25,
    price: 4500,
    type: "comfort",
    status: "completed",
    paymentMethod: "wave",
    paymentStatus: "paid",
    requestedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    acceptedAt: new Date(Date.now() - 4 * 60 * 60 * 1000 + 45000),
    startedAt: new Date(Date.now() - 4 * 60 * 60 * 1000 + 6 * 60000),
    completedAt: new Date(Date.now() - 4 * 60 * 60 * 1000 + 34 * 60000),
    rating: 4,
  },
  {
    id: generateId(),
    customerId: "cust_3",
    customerName: "Kouassi N'Guessan",
    customerPhone: "+225 01 34 56 78 90",
    driverId: "driver_1",
    pickupLocation: ABIDJAN_LOCATIONS[4]!,
    dropoffLocation: ABIDJAN_LOCATIONS[0]!,
    distance: 10.5,
    duration: 35,
    estimatedDuration: 32,
    price: 5500,
    type: "standard",
    status: "completed",
    paymentMethod: "cash",
    paymentStatus: "paid",
    requestedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    acceptedAt: new Date(Date.now() - 6 * 60 * 60 * 1000 + 20000),
    startedAt: new Date(Date.now() - 6 * 60 * 60 * 1000 + 4 * 60000),
    completedAt: new Date(Date.now() - 6 * 60 * 60 * 1000 + 39 * 60000),
    rating: 5,
  },
  {
    id: generateId(),
    customerId: "cust_4",
    customerName: "Akissi Koné",
    customerPhone: "+225 07 45 67 89 01",
    driverId: "driver_1",
    pickupLocation: ABIDJAN_LOCATIONS[11]!,
    dropoffLocation: ABIDJAN_LOCATIONS[0]!,
    distance: 7.8,
    duration: 0,
    estimatedDuration: 24,
    price: 4200,
    type: "standard",
    status: "in_progress",
    paymentMethod: "wave",
    paymentStatus: "pending",
    requestedAt: new Date(Date.now() - 15 * 60 * 1000),
    acceptedAt: new Date(Date.now() - 14 * 60 * 1000),
    startedAt: new Date(Date.now() - 10 * 60 * 1000),
  },
  {
    id: generateId(),
    customerId: "cust_5",
    customerName: "Koffi Touré",
    customerPhone: "+225 05 56 78 90 12",
    driverId: "driver_1",
    pickupLocation: ABIDJAN_LOCATIONS[6]!,
    dropoffLocation: ABIDJAN_LOCATIONS[12]!,
    distance: 9.2,
    duration: 0,
    estimatedDuration: 28,
    price: 4800,
    type: "comfort",
    status: "accepted",
    paymentMethod: "wave",
    paymentStatus: "pending",
    requestedAt: new Date(Date.now() - 5 * 60 * 1000),
    acceptedAt: new Date(Date.now() - 4 * 60 * 1000),
  },
];

// Générer plus de courses pour l'historique
export function generateMockRides(count: number = 50): Ride[] {
  const rides: Ride[] = [...MOCK_RIDES];

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 30);
    const hoursAgo = Math.floor(Math.random() * 24);
    const requestedAt = new Date(
      Date.now() - daysAgo * 24 * 60 * 60 * 1000 - hoursAgo * 60 * 60 * 1000
    );

    const pickupIdx = Math.floor(Math.random() * ALL_LOCATIONS.length);
    let dropoffIdx = Math.floor(Math.random() * ALL_LOCATIONS.length);
    while (dropoffIdx === pickupIdx) {
      dropoffIdx = Math.floor(Math.random() * ALL_LOCATIONS.length);
    }

    const pickupLocation = ALL_LOCATIONS[pickupIdx];
    const dropoffLocation = ALL_LOCATIONS[dropoffIdx];

    if (!pickupLocation || !dropoffLocation) continue;

    // Distance plus longue si villes différentes
    const isSameCity = pickupLocation.city === dropoffLocation.city;
    const baseDistance = isSameCity ? 2 + Math.random() * 12 : 50 + Math.random() * 150;
    const distance = parseFloat(baseDistance.toFixed(1));
    
    const duration = isSameCity 
      ? Math.ceil(distance * 3 + Math.random() * 10)
      : Math.ceil(distance * 1.5 + Math.random() * 30);
    
    const price = isSameCity
      ? Math.round(distance * 500 + 1500)
      : Math.round(distance * 350 + 5000);

    const statuses: RideStatus[] = [
      "completed",
      "completed",
      "completed",
      "cancelled",
    ];
    const statusIdx = Math.floor(Math.random() * statuses.length);
    const status = statuses[statusIdx];
    
    const customerNameIdx = Math.floor(Math.random() * CUSTOMER_NAMES.length);
    const customerName = CUSTOMER_NAMES[customerNameIdx];

    const rideTypes = ["standard", "standard", "standard", "comfort", "premium"];
    const rideTypeIdx = Math.floor(Math.random() * rideTypes.length);
    const rideType = rideTypes[rideTypeIdx];

    const paymentMethods = ["wave", "orange_money", "mtn_money", "moov_money", "cash", "card"];
    const paymentMethodIdx = Math.floor(Math.random() * paymentMethods.length);
    const paymentMethod = paymentMethods[paymentMethodIdx];

    // Opérateurs téléphoniques ivoiriens
    const operators = ["07", "05", "01", "27"];
    const operator = operators[Math.floor(Math.random() * operators.length)];

    rides.push({
      id: generateId(),
      customerId: `cust_${i + 10}`,
      customerName: customerName || "Client Anonyme",
      customerPhone: `+225 ${operator} ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)}`,
      driverId: "driver_1",
      pickupLocation: pickupLocation,
      dropoffLocation: dropoffLocation,
      distance: distance,
      duration: status === "completed" ? duration : 0,
      estimatedDuration: duration,
      price,
      type: rideType as any,
      status: status || "pending",
      paymentMethod: paymentMethod as any,
      paymentStatus:
        status === "completed"
          ? Math.random() > 0.2
            ? "paid"
            : "pending"
          : "pending",
      requestedAt,
      acceptedAt:
        status !== "cancelled"
          ? new Date(requestedAt.getTime() + 30000)
          : undefined,
      startedAt:
        status === "completed"
          ? new Date(requestedAt.getTime() + 5 * 60000)
          : undefined,
      completedAt:
        status === "completed"
          ? new Date(requestedAt.getTime() + (5 + duration) * 60000)
          : undefined,
      cancelledAt:
        status === "cancelled"
          ? new Date(requestedAt.getTime() + 2 * 60000)
          : undefined,
      rating:
        status === "completed" ? Math.floor(Math.random() * 2) + 4 : undefined,
      tips:
        status === "completed" && Math.random() > 0.7
          ? Math.floor(Math.random() * 2000 + 500)
          : undefined,
      comment:
        status === "completed" && Math.random() > 0.5
          ? [
              "Excellent chauffeur !",
              "Très ponctuel, je recommande",
              "Conduite souple et agréable",
              "Parfait, merci beaucoup",
              "Très professionnel",
            ][Math.floor(Math.random() * 5)]
          : undefined,
    });
  }

  return rides.sort(
    (a, b) => b.requestedAt.getTime() - a.requestedAt.getTime()
  );
}