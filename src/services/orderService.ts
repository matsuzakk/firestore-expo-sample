/**
 * Order service - real-time Firestore subscription
 */
import firestore, {
  FirebaseFirestoreTypes,
} from '@react-native-firebase/firestore';
import { FIRESTORE_ORDERS_COLLECTION } from '../config/env';
import type { Order, OrderDoc } from '../types/order';

type QuerySnapshot = FirebaseFirestoreTypes.QuerySnapshot;
type QueryDocSnapshot = FirebaseFirestoreTypes.QueryDocumentSnapshot;

function toOrder(doc: QueryDocSnapshot): Order {
  const d = doc.data() as OrderDoc;
  return {
    id: doc.id,
    orderId: d.orderId ?? doc.id,
    deliveryStatus: d.deliveryStatus ?? '不明',
    orderAmount: Number(d.orderAmount) ?? 0,
  };
}

/**
 * Subscribe to orders collection (real-time).
 * Returns unsubscribe for cleanup.
 */
export function subscribeToOrders(
  onUpdate: (orders: Order[]) => void,
  onError?: (err: Error) => void
): () => void {
  return firestore()
    .collection(FIRESTORE_ORDERS_COLLECTION)
    .onSnapshot(
      (snapshot: QuerySnapshot) => onUpdate(snapshot.docs.map(toOrder)),
      (err) => onError?.(err)
    );
}
