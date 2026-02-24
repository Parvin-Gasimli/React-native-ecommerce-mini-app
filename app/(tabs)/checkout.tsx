import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useCart } from '@/contexts/cart-context';
import { useOrders } from '@/contexts/orders-context';
import { useAuth } from '@/contexts/auth-context';
import { Order } from '@/types/order';

const DELIVERY_FEE = 5.99;
type PaymentMethod = 'card' | 'cash' | 'wallet';

export default function CheckoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { items, getSubtotal, clearCart } = useCart();
  const { addOrder } = useOrders();
  const colorScheme = useColorScheme() ?? 'light';
  const tint = useThemeColor({}, 'tint');
  const bg = useThemeColor({}, 'background');
  const text = useThemeColor({}, 'text');
  const muted = useThemeColor({}, 'icon');

  const [fullName, setFullName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const subtotal = getSubtotal();
  const total = subtotal + DELIVERY_FEE;

  const gradientColors =
    tint === '#fff' || tint === '#ffffff' ? ['#3b82f6', '#2563eb'] : [tint, tint + 'CC'];

  const handlePlaceOrder = async () => {
    if (!fullName.trim() || !phone.trim() || !address.trim() || !city.trim() || !zipCode.trim()) {
      return;
    }
    if (paymentMethod === 'card' && (!cardNumber || !expiry || !cvv)) {
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const order: Order = {
      id: Date.now().toString(),
      orderNumber: `ORD-${Date.now().toString().slice(-8)}`,
      items: [...items],
      subtotal,
      deliveryFee: DELIVERY_FEE,
      total,
      status: 'Pending',
      createdAt: new Date(),
      shippingAddress: { fullName, phone, address, city, zipCode },
      paymentMethod: paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'cash' ? 'Cash on Delivery' : 'Apple Pay / Google Pay',
    };
    addOrder(order);
    clearCart();
    setLoading(false);
    setOrderSuccess(true);
  };

  if (!user) {
    router.replace('/(auth)/login');
    return null;
  }

  if (orderSuccess) {
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <View style={[styles.success, { paddingTop: insets.top + 80 }]}>
          <View style={[styles.successIcon, { backgroundColor: tint + '20' }]}>
            <MaterialIcons name="check-circle" size={64} color={tint} />
          </View>
          <Text style={[styles.successTitle, { color: text }]}>Order Placed!</Text>
          <Text style={[styles.successSubtitle, { color: muted }]}>
            Thank you for your order
          </Text>
          <Pressable
            onPress={() => router.replace('/(tabs)')}
            style={({ pressed }) => [styles.successBtn, pressed && styles.btnPressed]}
          >
            <LinearGradient
              colors={gradientColors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.successBtn}
            >
              <Text style={styles.successBtnText}>Continue Shopping</Text>
            </LinearGradient>
          </Pressable>
          <Pressable
            onPress={() => router.replace('/(tabs)/orders')}
            style={[styles.ordersLink, { borderColor: tint }]}
          >
            <Text style={[styles.ordersLinkText, { color: tint }]}>View Orders</Text>
          </Pressable>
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
        <Text style={[styles.title, { color: text }]}>Checkout</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 200 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionTitle, { color: text }]}>Shipping Details</Text>
        <TextInput
          style={[styles.input, { color: text }]}
          placeholder="Full Name"
          placeholderTextColor={muted}
          value={fullName}
          onChangeText={setFullName}
        />
        <TextInput
          style={[styles.input, { color: text }]}
          placeholder="Phone"
          placeholderTextColor={muted}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <TextInput
          style={[styles.input, { color: text }]}
          placeholder="Address"
          placeholderTextColor={muted}
          value={address}
          onChangeText={setAddress}
        />
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.halfInput, { color: text }]}
            placeholder="City"
            placeholderTextColor={muted}
            value={city}
            onChangeText={setCity}
          />
          <TextInput
            style={[styles.input, styles.halfInput, { color: text }]}
            placeholder="ZIP Code"
            placeholderTextColor={muted}
            value={zipCode}
            onChangeText={setZipCode}
            keyboardType="numeric"
          />
        </View>

        <Text style={[styles.sectionTitle, { color: text, marginTop: 24 }]}>Payment</Text>
        {(['card', 'cash', 'wallet'] as const).map((m) => (
          <Pressable
            key={m}
            onPress={() => setPaymentMethod(m)}
            style={[
              styles.paymentOption,
              { backgroundColor: colorScheme === 'dark' ? '#1e2224' : '#f8f9fa', borderColor: paymentMethod === m ? tint : 'transparent' },
            ]}
          >
            <MaterialIcons
              name={m === 'card' ? 'credit-card' : m === 'cash' ? 'payments' : 'account-balance-wallet'}
              size={24}
              color={paymentMethod === m ? tint : muted}
            />
            <Text style={[styles.paymentLabel, { color: text }]}>
              {m === 'card' ? 'Credit Card' : m === 'cash' ? 'Cash on Delivery' : 'Apple Pay / Google Pay'}
            </Text>
            <View style={[styles.radio, { backgroundColor: paymentMethod === m ? tint : 'transparent', borderColor: tint }]}>
              {paymentMethod === m && <View style={styles.radioInner} />}
            </View>
          </Pressable>
        ))}

        {paymentMethod === 'card' && (
          <View style={styles.cardFields}>
            <TextInput
              style={[styles.input, { color: text }]}
              placeholder="Card Number"
              placeholderTextColor={muted}
              value={cardNumber}
              onChangeText={setCardNumber}
              keyboardType="number-pad"
            />
            <View style={styles.row}>
              <TextInput
                style={[styles.input, styles.halfInput, { color: text }]}
                placeholder="Expiry (MM/YY)"
                placeholderTextColor={muted}
                value={expiry}
                onChangeText={setExpiry}
                keyboardType="number-pad"
              />
              <TextInput
                style={[styles.input, styles.halfInput, { color: text }]}
                placeholder="CVV"
                placeholderTextColor={muted}
                value={cvv}
                onChangeText={setCvv}
                keyboardType="number-pad"
                secureTextEntry
              />
            </View>
          </View>
        )}

        <View style={[styles.totalRow, { borderTopColor: muted + '40' }]}>
          <Text style={[styles.totalLabel, { color: text }]}>Total</Text>
          <Text style={[styles.totalValue, { color: tint }]}>${total.toFixed(2)}</Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 24, backgroundColor: bg }]}>
        <Pressable
          onPress={handlePlaceOrder}
          disabled={loading}
          style={({ pressed }) => [styles.placeWrap, pressed && styles.btnPressed]}
        >
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.placeBtn}
          >
            <Text style={styles.placeText}>{loading ? 'Processing...' : 'Place Order'}</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 16 },
  backBtn: { marginRight: 16 },
  title: { fontSize: 24, fontWeight: '700' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
  },
  row: { flexDirection: 'row', gap: 12 },
  halfInput: { flex: 1 },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 2,
  },
  paymentLabel: { flex: 1, fontSize: 16, marginLeft: 12 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#fff' },
  cardFields: { marginTop: 8, marginBottom: 16 },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 16,
    marginTop: 16,
    borderTopWidth: 1,
  },
  totalLabel: { fontSize: 18, fontWeight: '700' },
  totalValue: { fontSize: 20, fontWeight: '800' },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  placeWrap: { borderRadius: 20, overflow: 'hidden' },
  btnPressed: { opacity: 0.9 },
  placeBtn: { paddingVertical: 16, alignItems: 'center', borderRadius: 20 },
  placeText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  success: { flex: 1, alignItems: 'center', paddingHorizontal: 40 },
  successIcon: { width: 100, height: 100, borderRadius: 50, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  successTitle: { fontSize: 26, fontWeight: '700', marginBottom: 8 },
  successSubtitle: { fontSize: 16, color: '#666', marginBottom: 32 },
  successBtn: { paddingVertical: 16, paddingHorizontal: 32, borderRadius: 20 },
  successBtnText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  ordersLink: { marginTop: 16, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 12, borderWidth: 2 },
  ordersLinkText: { fontSize: 16, fontWeight: '600' },
});
