// src/services/mock/rides.mock.ts

import { Ride, RideStatus } from "@/types";
import { generateId } from "@/lib/utils";

/**
 * Service de données mock pour les courses
 */

const DAKAR_LOCATIONS = [
  { address: "Plateau, Dakar", lat: 14.6928, lng: -17.4467, city: "Dakar" },
  { address: "Almadies, Dakar", lat: 14.7392, lng: -17.5158, city: "Dakar" },
  { address: "Mermoz, Dakar", lat: 14.7158, lng: -17.4683, city: "Dakar" },
  { address: "Ouakam, Dakar", lat: 14.7208, lng: -17.4931, city: "Dakar" },
  { address: "Point E, Dakar", lat: 14.705, lng: -17.4558, city: "Dakar" },
  { address: "Liberté 6, Dakar", lat: 14.7103, lng: -17.4639, city: "Dakar" },
  {
    address: "HLM Grand Yoff, Dakar",
    lat: 14.7456,
    lng: -17.4528,
    city: "Dakar",
  },
  { address: "Sacré-Cœur, Dakar", lat: 14.7167, lng: -17.465, city: "Dakar" },
];

const CUSTOMER_NAMES = [
  "Moussa Diallo",
  "Fatou Sall",
  "Amadou Ba",
  "Aïssatou Ndiaye",
  "Cheikh Sy",
  "Mariama Fall",
  "Ousmane Kane",
  "Bineta Diop",
];

export const MOCK_RIDES: Ride[] = [
  {
    id: generateId(),
    customerId: "cust_1",
    customerName: "Moussa Diallo",
    customerPhone: "+221 77 123 45 67",
    driverId: "driver_1",
    pickupLocation: DAKAR_LOCATIONS[0]!,
    dropoffLocation: DAKAR_LOCATIONS[2]!,
    distance: 4.2,
    duration: 18,
    estimatedDuration: 15,
    price: 2500,
    type: "standard",
    status: "completed",
    paymentMethod: "wave",
    paymentStatus: "paid",
    requestedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    acceptedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 30000),
    startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 5 * 60000),
    completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 23 * 60000),
    rating: 5,
    comment: "Excellent service, très ponctuel !",
    tips: 500,
  },
  {
    id: generateId(),
    customerId: "cust_2",
    customerName: "Fatou Sall",
    customerPhone: "+221 76 234 56 78",
    driverId: "driver_1",
    pickupLocation: DAKAR_LOCATIONS[1]!,
    dropoffLocation: DAKAR_LOCATIONS[5]!,
    distance: 8.5,
    duration: 25,
    estimatedDuration: 22,
    price: 4200,
    type: "comfort",
    status: "completed",
    paymentMethod: "card",
    paymentStatus: "paid",
    requestedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    acceptedAt: new Date(Date.now() - 4 * 60 * 60 * 1000 + 45000),
    startedAt: new Date(Date.now() - 4 * 60 * 60 * 1000 + 6 * 60000),
    completedAt: new Date(Date.now() - 4 * 60 * 60 * 1000 + 31 * 60000),
    rating: 4,
  },
  {
    id: generateId(),
    customerId: "cust_3",
    customerName: "Amadou Ba",
    customerPhone: "+221 78 345 67 89",
    driverId: "driver_1",
    pickupLocation: DAKAR_LOCATIONS[3]!,
    dropoffLocation: DAKAR_LOCATIONS[7]!,
    distance: 3.1,
    duration: 12,
    estimatedDuration: 12,
    price: 1800,
    type: "standard",
    status: "completed",
    paymentMethod: "cash",
    paymentStatus: "paid",
    requestedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    acceptedAt: new Date(Date.now() - 6 * 60 * 60 * 1000 + 20000),
    startedAt: new Date(Date.now() - 6 * 60 * 60 * 1000 + 4 * 60000),
    completedAt: new Date(Date.now() - 6 * 60 * 60 * 1000 + 16 * 60000),
    rating: 5,
  },
  {
    id: generateId(),
    customerId: "cust_4",
    customerName: "Aïssatou Ndiaye",
    customerPhone: "+221 77 456 78 90",
    driverId: "driver_1",
    pickupLocation: DAKAR_LOCATIONS[4]!,
    dropoffLocation: DAKAR_LOCATIONS[1]!,
    distance: 6.8,
    duration: 0,
    estimatedDuration: 20,
    price: 3500,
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
    customerName: "Cheikh Sy",
    customerPhone: "+221 76 567 89 01",
    driverId: "driver_1",
    pickupLocation: DAKAR_LOCATIONS[6]!,
    dropoffLocation: DAKAR_LOCATIONS[0]!,
    distance: 7.2,
    duration: 0,
    estimatedDuration: 23,
    price: 3800,
    type: "comfort",
    status: "accepted",
    paymentMethod: "card",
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

    const pickupIdx = Math.floor(Math.random() * DAKAR_LOCATIONS.length);
    let dropoffIdx = Math.floor(Math.random() * DAKAR_LOCATIONS.length);
    while (dropoffIdx === pickupIdx) {
      dropoffIdx = Math.floor(Math.random() * DAKAR_LOCATIONS.length);
    }

    const pickupLocation = DAKAR_LOCATIONS[pickupIdx];
    const dropoffLocation = DAKAR_LOCATIONS[dropoffIdx];

    if (!pickupLocation || !dropoffLocation) continue;

    const distance = 2 + Math.random() * 15;
    const duration = Math.ceil(distance * 3 + Math.random() * 10);
    const price = Math.round(distance * 500 + 1000);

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

    const rideTypes = ["standard", "standard", "comfort", "premium"];
    const rideTypeIdx = Math.floor(Math.random() * rideTypes.length);
    const rideType = rideTypes[rideTypeIdx];

    const paymentMethods = ["wave", "card", "cash", "mobile"];
    const paymentMethodIdx = Math.floor(Math.random() * paymentMethods.length);
    const paymentMethod = paymentMethods[paymentMethodIdx];

    rides.push({
      id: generateId(),
      customerId: `cust_${i + 10}`,
      customerName: customerName || "Anonyme",
      customerPhone: `+221 7${Math.floor(Math.random() * 10)} ${Math.floor(Math.random() * 900 + 100)} ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)}`,
      driverId: "driver_1",
      pickupLocation: pickupLocation,
      dropoffLocation: dropoffLocation,
      distance: parseFloat(distance.toFixed(1)),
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
          ? Math.floor(Math.random() * 1000)
          : undefined,
    });
  }

  return rides.sort(
    (a, b) => b.requestedAt.getTime() - a.requestedAt.getTime()
  );
}
