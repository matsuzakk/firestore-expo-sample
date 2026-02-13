/**
 * Order list component - displays order data (orderId, deliveryStatus, orderAmount)
 * Real-time updates via Firestore onSnapshot
 */
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { subscribeToOrders } from '../services/orderService';
import type { Order } from '../types/order';

function OrderItem({ order }: { order: Order }) {
  return (
    <View style={styles.orderItem}>
      <Text style={styles.orderId}>{order.orderId}</Text>
      <View style={styles.row}>
        <Text style={styles.label}>配送状況:</Text>
        <Text style={styles.status}>{order.deliveryStatus}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>注文金額:</Text>
        <Text style={styles.amount}>¥{order.orderAmount.toLocaleString()}</Text>
      </View>
    </View>
  );
}

export default function OrderList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToOrders(
      (newOrders) => {
        setOrders(newOrders);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err?.message ?? 'Firestoreへの接続に失敗しました');
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>注文を読み込み中...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorTitle}>接続エラー</Text>
        <Text style={styles.errorMessage}>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={orders}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <OrderItem order={item} />}
      contentContainerStyle={styles.list}
      ListEmptyComponent={
        <Text style={styles.emptyText}>注文がありません</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#c00',
  },
  errorMessage: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  list: {
    padding: 16,
    paddingBottom: 32,
  },
  orderItem: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#0a7ea4',
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    marginTop: 4,
  },
  label: {
    fontSize: 14,
    color: '#666',
    width: 80,
  },
  status: {
    fontSize: 14,
    flex: 1,
  },
  amount: {
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    padding: 32,
    color: '#999',
  },
});
