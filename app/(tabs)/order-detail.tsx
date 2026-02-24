import { useRouter, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useOrders } from '@/contexts/orders-context';

export default function OrderDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const insets = useSafeAreaInsets();
  const { getOrderById } = useOrders();
  const order = id ? getOrderById(id) : null;
  const colorScheme = useColorScheme() ?? 'light';
  const tint = useThemeColor({}, 'tint');
  const bg = useThemeColor({}, 'background');
  const text = useThemeColor({}, 'text');
  const muted = useThemeColor({}, 'icon');
  const cardBg = colorScheme === 'dark' ? '#1e2224' : '#f8f9fa';

  if (!order) {
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Pressable onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={24} color={text} />
          </Pressable>
        </View>
        <View style={styles.empty}>
          <Text style={[styles.emptyText, { color: muted }]}>Order not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={text} />
        </Pressable>
        <Text style={[styles.title, { color: text }]}>{order.orderNumber}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.statusCard, { backgroundColor: tint + '15' }]}>
          <Text style={[styles.statusLabel, { color: muted }]}>Status</Text>
          <Text style={[styles.statusValue, { color: tint }]}>{order.status}</Text>
        </View>

        <Text style={[styles.sectionTitle, { color: text }]}>Items</Text>
        {order.items.map((item) => (
          <View key={item.product.id} style={[styles.item, { backgroundColor: cardBg }]}>
            <Image source={{ uri: item.product.image }} style={styles.itemImage} contentFit="cover" />
            <View style={styles.itemContent}>
              <Text style={[styles.itemTitle, { color: text }]}>{item.product.title}</Text>
              <Text style={[styles.itemMeta, { color: muted }]}>
                Qty: {item.quantity} × ${item.product.price.toFixed(2)}
              </Text>
            </View>
            <Text style={[styles.itemTotal, { color: tint }]}>
              ${(item.product.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}

        <Text style={[styles.sectionTitle, { color: text }]}>Shipping</Text>
        <View style={[styles.addressCard, { backgroundColor: cardBg }]}>
          <Text style={[styles.addressText, { color: text }]}>{order.shippingAddress.fullName}</Text>
          <Text style={[styles.addressText, { color: muted }]}>{order.shippingAddress.phone}</Text>
          <Text style={[styles.addressText, { color: text }]}>{order.shippingAddress.address}</Text>
          <Text style={[styles.addressText, { color: text }]}>
            {order.shippingAddress.city}, {order.shippingAddress.zipCode}
          </Text>
        </View>

        <View style={[styles.summary, { borderTopColor: muted + '40' }]}>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: muted }]}>Subtotal</Text>
            <Text style={[styles.summaryValue, { color: text }]}>${order.subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: muted }]}>Delivery</Text>
            <Text style={[styles.summaryValue, { color: text }]}>${order.deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={[styles.totalLabel, { color: text }]}>Total</Text>
            <Text style={[styles.totalValue, { color: tint }]}>${order.total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 16 },
  backBtn: { marginRight: 16 },
  title: { fontSize: 20, fontWeight: '700' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 8 },
  statusCard: { padding: 16, borderRadius: 12, marginBottom: 24 },
  statusLabel: { fontSize: 12 },
  statusValue: { fontSize: 18, fontWeight: '700', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  itemImage: { width: 56, height: 56, borderRadius: 8 },
  itemContent: { flex: 1, marginLeft: 12 },
  itemTitle: { fontSize: 15, fontWeight: '600' },
  itemMeta: { fontSize: 13, marginTop: 4 },
  itemTotal: { fontSize: 15, fontWeight: '700' },
  addressCard: { padding: 16, borderRadius: 12, marginBottom: 24 },
  addressText: { fontSize: 14, marginBottom: 4 },
  summary: { paddingTop: 16, marginTop: 8, borderTopWidth: 1 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { fontSize: 14 },
  summaryValue: { fontSize: 14 },
  totalRow: { marginTop: 8, marginBottom: 0 },
  totalLabel: { fontSize: 18, fontWeight: '700' },
  totalValue: { fontSize: 20, fontWeight: '800' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 16 },
});
