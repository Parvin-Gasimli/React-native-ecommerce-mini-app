import { useRouter } from 'expo-router'
import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ScrollView,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCart } from '@/contexts/cart-context'
import { useThemeColor } from '@/hooks/use-theme-color'

const DELIVERY_FEE = 5.99
const PROMO_DISCOUNT = 0.15

export default function CheckoutScreen() {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { items, getSubtotal, clearCart } = useCart()

  const tint = useThemeColor({}, 'tint')
  const bg = useThemeColor({}, 'background')
  const text = useThemeColor({}, 'text')
  const muted = useThemeColor({}, 'icon')

  const [promo, setPromo] = useState('')
  const [applied, setApplied] = useState(false)
  const [loading, setLoading] = useState(false)

  const subtotal = getSubtotal()
  const discount = applied ? subtotal * PROMO_DISCOUNT : 0
  const total = subtotal - discount + DELIVERY_FEE

  const applyPromo = () => {
    if (promo.toLowerCase() === 'save15') {
      setApplied(true)
    }
  }

  const handlePayment = async () => {
    setLoading(true)

    try {
      await fetch('https://your-api.com/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          subtotal,
          discount,
          total,
        }),
      })

      clearCart()
      router.replace('/(tabs)/orders')
    } catch (e) {
      console.log(e)
    } finally {
      setLoading(false)
    }
  }

  return (
   <SafeAreaView
   style={[styles.container, { backgroundColor: bg }]}
   >
     <View style={[styles.container, { backgroundColor: bg }]}>
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 180,
        }}
      >
        <Text style={[styles.title, { color: text }]}>
          Checkout
        </Text>

        <View style={styles.card}>
          <Text style={[styles.sectionTitle, { color: text }]}>
            Order Summary
          </Text>

          <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
          <Row label="Delivery" value={`$${DELIVERY_FEE}`} />

          {applied && (
            <Row
              label="Discount"
              value={`- $${discount.toFixed(2)}`}
              color="#22c55e"
            />
          )}

          <View style={styles.divider} />

          <Row
            label="Total"
            value={`$${total.toFixed(2)}`}
            bold
            big
          />
        </View>

        <View style={styles.card}>
          <Text style={[styles.sectionTitle, { color: text }]}>
            Promo Code
          </Text>

          <View style={styles.promoRow}>
            <TextInput
              value={promo}
              onChangeText={setPromo}
              placeholder="Enter promo code"
              style={styles.promoInput}
            />

            <Pressable
              onPress={applyPromo}
              style={styles.promoBtn}
            >
              <Text style={{ color: '#fff' }}>Apply</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={[styles.sectionTitle, { color: text }]}>
            Payment
          </Text>

          <Pressable style={styles.payOption}>
            <MaterialIcons name="credit-card" size={22} />
            <Text style={styles.payText}>Credit / Debit Card</Text>
          </Pressable>

          <Pressable style={styles.applePay}>
            <Text style={styles.appleText}> Pay</Text>
          </Pressable>

          <Pressable style={styles.googlePay}>
            <Text style={styles.googleText}>G Pay</Text>
          </Pressable>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
        ]}
      >
        <Pressable
          onPress={handlePayment}
          disabled={loading}
        >
          <LinearGradient
            colors={[tint, tint + 'CC']}
            style={styles.checkoutBtn}
          >
            <Text style={styles.checkoutText}>
              {loading ? 'Processing...' : 'Confirm Payment'}
            </Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
   </SafeAreaView>
  )
}

function Row({ label, value, bold, big, color }:{
  label?:string,
  value?:string,
  bold?:boolean,
  big?:any,
  color?:string|number
}) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, bold && { fontWeight: '700' }]}>
        {label}
      </Text>
      <Text
        style={[
          styles.rowValue,
          bold && { fontWeight: '700' },
          big && { fontSize: 18 },
          color && { color },
        ]}
      >
        {value}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 20 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },

  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  rowLabel: { fontSize: 14 },
  rowValue: { fontSize: 14 },

  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },

  promoRow: { flexDirection: 'row' },
  promoInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 12,
  },
  promoBtn: {
    backgroundColor: '#4f46e5',
    marginLeft: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 12,
  },

  payOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  payText: { marginLeft: 10 },

  applePay: {
    backgroundColor: '#000',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    alignItems: 'center',
  },
  appleText: { color: '#fff', fontWeight: '700' },

  googlePay: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  googleText: { fontWeight: '700' },

  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
  },

  checkoutBtn: {
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
  },

  checkoutText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
})