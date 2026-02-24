import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useWishlist } from '@/contexts/wishlist-context';
import { useCart } from '@/contexts/cart-context';
import { Product } from '@/types/product';
import { ProductDetailSheet } from '@/components/product-detail-sheet';

export default function WishlistScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const colorScheme = useColorScheme() ?? 'light';
  const tint = useThemeColor({}, 'tint');
  const bg = useThemeColor({}, 'background');
  const text = useThemeColor({}, 'text');
  const muted = useThemeColor({}, 'icon');
  const cardBg = colorScheme === 'dark' ? '#1e2224' : '#f8f9fa';

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);

  const cardWidth = (width - 48) / 2;
  const padding = 16;
  const gap = 12;

  const handleMoveToCart = (product: Product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  if (items.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <View style={[styles.empty, { paddingTop: insets.top + 80 }]}>
          <MaterialIcons name="favorite-border" size={64} color={muted} />
          <Text style={[styles.emptyTitle, { color: text }]}>No saved items</Text>
          <Text style={[styles.emptySubtitle, { color: muted }]}>
            Save products you love by tapping the heart
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={[styles.title, { color: text }]}>Wishlist</Text>
        <Text style={[styles.count, { color: muted }]}>{items.length} items</Text>
      </View>

      <View style={[styles.grid, { paddingBottom: insets.bottom + 24 }]}>
        {items.map((product) => (
          <View key={product.id} style={[styles.card, { backgroundColor: cardBg }]}>
            <Pressable
              onPress={() => {
                setSelectedProduct(product);
                setDetailVisible(true);
              }}
              style={styles.cardPress}
            >
              <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" />
              <Pressable
                onPress={() => removeFromWishlist(product.id)}
                style={styles.heartBtn}
                hitSlop={8}
              >
                <MaterialIcons name="favorite" size={22} color="#ef4444" />
              </Pressable>
              <View style={styles.cardContent}>
                <Text style={[styles.cardTitle, { color: text }]} numberOfLines={2}>
                  {product.title}
                </Text>
                <Text style={[styles.cardPrice, { color: tint }]}>
                  ${product.price.toFixed(2)}
                </Text>
              </View>
            </Pressable>
            <Pressable
              onPress={() => handleMoveToCart(product)}
              style={[styles.moveBtn, { backgroundColor: tint + '20' }]}
            >
              <MaterialIcons name="shopping-cart" size={18} color={tint} />
              <Text style={[styles.moveBtnText, { color: tint }]}>Move to Cart</Text>
            </Pressable>
          </View>
        ))}
      </View>

      <ProductDetailSheet
        product={selectedProduct}
        visible={detailVisible}
        onClose={() => {
          setDetailVisible(false);
          setSelectedProduct(null);
        }}
        accentColor={tint}
        bg={bg}
        textColor={text}
        mutedColor={muted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  title: { fontSize: 28, fontWeight: '700' },
  count: { fontSize: 14, marginTop: 4 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  card: {
    width: '47%',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  cardPress: { paddingBottom: 8 },
  image: { width: '100%', aspectRatio: 1, borderRadius: 12 },
  heartBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: { paddingHorizontal: 12, paddingTop: 8 },
  cardTitle: { fontSize: 14, fontWeight: '600' },
  cardPrice: { fontSize: 15, fontWeight: '700', marginTop: 4 },
  moveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  moveBtnText: { fontSize: 13, fontWeight: '600' },
  empty: { flex: 1, alignItems: 'center', paddingHorizontal: 40 },
  emptyTitle: { fontSize: 22, fontWeight: '700', marginTop: 16 },
  emptySubtitle: { fontSize: 16, marginTop: 8, textAlign: 'center' },
});
