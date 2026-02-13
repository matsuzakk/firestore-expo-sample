/**
 * Environment variables (EXPO_PUBLIC_* are embedded at build time)
 */

export const FIRESTORE_ORDERS_COLLECTION =
  process.env.EXPO_PUBLIC_FIRESTORE_ORDERS_COLLECTION ?? 'orders';
