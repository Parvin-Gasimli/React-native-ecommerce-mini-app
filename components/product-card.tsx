import { Image } from 'expo-image';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  index?: number;
  accentColor: string;
  cardBg: string;
  textColor: string;
  mutedColor: string;
  showWishlist?: boolean;
  isInWishlist?: boolean;
  onWishlistToggle?: () => void;
}

export function ProductCard({
  product,
  onPress,
  index = 0,
  accentColor,
  cardBg,
  textColor,
  mutedColor,
  showWishlist = false,
  isInWishlist = false,
  onWishlistToggle,
}: ProductCardProps) {
  return (
    <Animated.View
      entering={FadeInUp.duration(400).delay(index * 60).springify().damping(15)}
      style={styles.wrapper}
    >
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: cardBg },
          pressed && styles.cardPressed,
        ]}
      >
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          contentFit="cover"
        />
        <View style={styles.badge}>
          <MaterialIcons name="star" size={12} color="#FFB800" />
          <Text style={styles.ratingText}>{product.rating}</Text>
        </View>
        {showWishlist && (
          <Pressable
            onPress={(e) => {
              e?.stopPropagation?.();
              onWishlistToggle?.();
            }}
            style={styles.wishlistBtn}
            hitSlop={8}
          >
            <MaterialIcons
              name={isInWishlist ? 'favorite' : 'favorite-border'}
              size={22}
              color={isInWishlist ? '#ef4444' : 'rgba(255,255,255,0.9)'}
            />
          </Pressable>
        )}
        <View style={styles.content}>
          <Text style={[styles.title, { color: textColor }]} numberOfLines={2}>
            {product.title}
          </Text>
          <Text style={[styles.description, { color: mutedColor }]} numberOfLines={2}>
            {product.description}
          </Text>
          <Text style={[styles.price, { color: accentColor }]}>
            ${product.price.toFixed(2)}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  card: {
    borderRadius: 12,
    overflow: 'hidden',
    paddingBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.95,
    transform: [{ scale: 0.98 }],
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
  },
  wishlistBtn: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
    marginTop: 4,
    opacity: 0.8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
  },
});
