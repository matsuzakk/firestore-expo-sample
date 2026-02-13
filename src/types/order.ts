/**
 * Order data structure (matches Firestore document schema)
 */
export type Order = {
  id: string;
  orderId: string;
  deliveryStatus: string;
  orderAmount: number;
};

/** Firestore document fields (Order without id, partial) */
export type OrderDoc = Partial<Omit<Order, 'id'>>;
