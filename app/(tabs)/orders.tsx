import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useOrders } from '@/contexts/orders-context';
import { useAuth } from '@/contexts/auth-context';
import { Order } from '@/types/order';

const STATUS_COLORS: Record<string, string> = {
  Pending: '#f59e0b',
  Shipped: '#3b82f6',
  Delivered: '#10b981',
};

export default function OrdersScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { orders } = useOrders();
  const colorScheme = useColorScheme() ?? 'light';
  const tint = useThemeColor({}, 'tint');
  const bg = useThemeColor({}, 'background');
  const text = useThemeColor({}, 'text');
  const muted = useThemeColor({}, 'icon');
  const cardBg = colorScheme === 'dark' ? '#1e2224' : '#f8f9fa';

  if (!user) {
    router.replace('/(auth)/login');
    return null;
  }

  const renderOrder = ({ item }: { item: Order }) => (
    <Pressable
      onPress={() => router.push(`/(tabs)/order-detail?id=${item.id}`)}
      style={[styles.card, { backgroundColor: cardBg }]}
    >
      <View style={styles.cardHeader}>
        <Text style={[styles.orderNumber, { color: tint }]}>{item.orderNumber}</Text>
        <View style={[styles.statusBadge, { backgroundColor: (STATUS_COLORS[item.status] ?? tint) + '25' }]}>
          <Text style={[styles.statusText, { color: STATUS_COLORS[item.status] ?? tint }]}>{item.status}</Text>
        </View>
      </View>
      <Text style={[styles.date, { color: muted }]}>
        {item.createdAt.toLocaleDateString()} · {item.items.length} items
      </Text>
      <Text style={[styles.total, { color: text }]}>${item.total.toFixed(2)}</Text>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={text} />
        </Pressable>
        <Text style={[styles.title, { color: text }]}>My Orders</Text>
      </View>

      {orders.length === 0 ? (
        <View style={[styles.empty, { paddingTop: insets.top + 80 }]}>
          <MaterialIcons name="receipt-long" size={64} color={muted} />
          <Text style={[styles.emptyTitle, { color: text }]}>No orders yet</Text>
          <Text style={[styles.emptySubtitle, { color: muted }]}>Your orders will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(i) => i.id}
          renderItem={renderOrder}
          contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 24 }]}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 16 },
  backBtn: { marginRight: 16 },
  title: { fontSize: 24, fontWeight: '700' },
  list: { paddingHorizontal: 20, paddingTop: 8 },
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderNumber: { fontSize: 16, fontWeight: '700' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '600' },
  date: { fontSize: 14, marginTop: 8 },
  total: { fontSize: 18, fontWeight: '700', marginTop: 8 },
  empty: { flex: 1, alignItems: 'center', paddingHorizontal: 40 },
  emptyTitle: { fontSize: 22, fontWeight: '700', marginTop: 16 },
  emptySubtitle: { fontSize: 16, marginTop: 8 },
});
