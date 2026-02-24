import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  ScrollView,
  Dimensions,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Product } from '@/types/product';
import { useRouter } from 'expo-router';
import { useCart } from '@/contexts/cart-context';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.88;

type TabId = 'description' | 'specifications' | 'reviews';

const TABS: { id: TabId; label: string }[] = [
  { id: 'description', label: 'Description' },
  { id: 'specifications', label: 'Specifications' },
  { id: 'reviews', label: 'Reviews' },
];

interface ProductDetailSheetProps {
  product: Product | null;
  visible: boolean;
  onClose: () => void;
  accentColor: string;
  bg: string;
  textColor: string;
  mutedColor: string;
}

export function ProductDetailSheet({
  product,
  visible,
  onClose,
  accentColor,
  bg,
  textColor,
  mutedColor,
}: ProductDetailSheetProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<TabId>('description');
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    onClose();
    router.push('/(tabs)/cart');
  };

  if (!product) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <Animated.View
          style={[styles.sheet, { backgroundColor: bg, paddingBottom: insets.bottom + 20 }]}
        >
          <View style={styles.handle} />
          <Pressable style={styles.closeBtn} onPress={onClose}>
            <MaterialIcons name="close" size={24} color={mutedColor} />
          </Pressable>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Image
              source={{ uri: product.image }}
              style={styles.heroImage}
              contentFit="cover"
            />
            <View style={styles.body}>
              <View style={styles.ratingRow}>
                <MaterialIcons name="star" size={18} color="#FFB800" />
                <Text style={[styles.ratingText, { color: mutedColor }]}>
                  {product.rating} · Popular
                </Text>
              </View>
              <Text style={[styles.productName, { color: textColor }]}>{product.title}</Text>
              <Text style={[styles.productPrice, { color: accentColor }]}>
                ${product.price.toFixed(2)}
              </Text>
            </View>

            {/* Tabs */}
            <View style={[styles.tabBar, { borderBottomColor: mutedColor + '30' }]}>
              {TABS.map((tab) => (
                <Pressable
                  key={tab.id}
                  onPress={() => setActiveTab(tab.id)}
                  style={[
                    styles.tab,
                    activeTab === tab.id && [styles.tabActive, { borderBottomColor: accentColor }],
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      { color: activeTab === tab.id ? accentColor : mutedColor },
                    ]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Animated.View key={activeTab} entering={FadeIn.duration(200)} style={styles.tabContent}>
              {activeTab === 'description' && (
                <Text style={[styles.tabBody, { color: textColor }]}>{product.description}</Text>
              )}
              {activeTab === 'specifications' && (
                <View style={styles.specList}>
                  {product.specifications &&
                    Object.entries(product.specifications).map(([key, val]) => (
                      <View key={key} style={[styles.specRow, { borderBottomColor: mutedColor + '20' }]}>
                        <Text style={[styles.specKey, { color: mutedColor }]}>{key}</Text>
                        <Text style={[styles.specVal, { color: textColor }]}>{val}</Text>
                      </View>
                    ))}
                  {(!product.specifications || Object.keys(product.specifications).length === 0) && (
                    <Text style={[styles.tabBody, { color: mutedColor }]}>No specifications.</Text>
                  )}
                </View>
              )}
              {activeTab === 'reviews' && (
                <View style={styles.reviewList}>
                  {product.reviews?.map((r, i) => (
                    <View key={i} style={[styles.reviewCard, { backgroundColor: mutedColor + '15' }]}>
                      <View style={styles.reviewHeader}>
                        <Text style={[styles.reviewAuthor, { color: textColor }]}>{r.author}</Text>
                        <View style={styles.reviewStars}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <MaterialIcons
                              key={s}
                              name={s <= r.rating ? 'star' : 'star-border'}
                              size={14}
                              color="#FFB800"
                            />
                          ))}
                        </View>
                      </View>
                      <Text style={[styles.reviewComment, { color: mutedColor }]}>{r.comment}</Text>
                    </View>
                  ))}
                  {(!product.reviews || product.reviews.length === 0) && (
                    <Text style={[styles.tabBody, { color: mutedColor }]}>No reviews yet.</Text>
                  )}
                </View>
              )}
            </Animated.View>
          </ScrollView>

          {/* Add to Cart */}
          <View style={[styles.cartSection, { backgroundColor: bg }]}>
            <View style={styles.quantityRow}>
              <Pressable
                onPress={() => setQuantity((q) => Math.max(1, q - 1))}
                style={[styles.qtyBtn, { borderColor: mutedColor }]}
              >
                <MaterialIcons name="remove" size={20} color={mutedColor} />
              </Pressable>
              <Text style={[styles.qtyText, { color: textColor }]}>{quantity}</Text>
              <Pressable
                onPress={() => setQuantity((q) => q + 1)}
                style={[styles.qtyBtn, { borderColor: accentColor }]}
              >
                <MaterialIcons name="add" size={20} color={accentColor} />
              </Pressable>
            </View>
            <Pressable
              onPress={handleAddToCart}
              style={({ pressed }) => [styles.addBtnWrap, pressed && styles.addBtnPressed]}
            >
              <LinearGradient
                colors={
                  accentColor.toLowerCase() === '#fff' || accentColor.toLowerCase() === '#ffffff'
                    ? ['#3b82f6', '#2563eb']
                    : [accentColor, accentColor + 'CC']
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.addBtn}
              >
                <Text style={styles.addBtnText}>Add to Cart</Text>
              </LinearGradient>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: SHEET_HEIGHT,
    paddingHorizontal: 20,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignSelf: 'center',
    marginTop: 12,
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 20,
    zIndex: 10,
  },
  scroll: {
    flexGrow: 0,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  heroImage: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginTop: 12,
  },
  body: {
    paddingVertical: 16,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  ratingText: {
    fontSize: 14,
  },
  productName: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 24,
    fontWeight: '800',
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    marginBottom: 16,
  },
  tab: {
    paddingVertical: 12,
    marginRight: 24,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {},
  tabText: {
    fontSize: 15,
    fontWeight: '600',
  },
  tabContent: {
    minHeight: 100,
  },
  tabBody: {
    fontSize: 15,
    lineHeight: 22,
  },
  specList: {},
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  specKey: {
    fontSize: 14,
  },
  specVal: {
    fontSize: 14,
    fontWeight: '600',
  },
  reviewList: {
    gap: 12,
  },
  reviewCard: {
    padding: 14,
    borderRadius: 12,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewAuthor: {
    fontSize: 15,
    fontWeight: '600',
  },
  reviewStars: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewComment: {
    fontSize: 14,
    lineHeight: 20,
  },
  cartSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 16,
    paddingHorizontal: 4,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  qtyBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    fontSize: 18,
    fontWeight: '700',
    minWidth: 24,
    textAlign: 'center',
  },
  addBtnWrap: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
  },
  addBtn: {
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnPressed: {
    opacity: 0.9,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
