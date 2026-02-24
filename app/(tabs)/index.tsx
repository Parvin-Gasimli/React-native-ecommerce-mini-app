import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MOCK_PRODUCTS } from '@/data/products';
import { Product } from '@/types/product';
import { FilterState } from '@/types/product';
import { ProductCard } from '@/components/product-card';
import { SearchFilterBar } from '@/components/search-filter-bar';
import { ProductDetailSheet } from '@/components/product-detail-sheet';
import { useWishlist } from '@/contexts/wishlist-context';
const INITIAL_FILTER: FilterState = {
  category: 'All',
  priceMin: 0,
  priceMax: 350,
  sort: 'popular',
};

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const colorScheme = useColorScheme() ?? 'light';
  const background = useThemeColor({}, 'background');
  const tint = useThemeColor({}, 'tint');
  const text = useThemeColor({}, 'text');
  const muted = useThemeColor({}, 'icon');
  const cardBg = colorScheme === 'dark' ? '#1e2224' : '#f8f9fa';

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterState>(INITIAL_FILTER);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);
  const { isInWishlist, toggleWishlist } = useWishlist();

  const filteredProducts = useMemo(() => {
    let result = [...MOCK_PRODUCTS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (filter.category !== 'All') {
      result = result.filter((p) => p.category === filter.category);
    }

    result = result.filter(
      (p) => p.price >= filter.priceMin && p.price <= filter.priceMax
    );

    if (filter.sort === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (filter.sort === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [searchQuery, filter]);

  const columnCount = 2;
  const gap = 12;
  const padding = 16;
  const cardWidth = (width - padding * 2 - gap) / columnCount;

  const handleProductPress = (product: Product) => {
    setSelectedProduct(product);
    setDetailVisible(true);
  };

  const handleFilterApply = () => {
    setFilterModalVisible(false);
  };

  const handleFilterReset = () => {
    setFilter(INITIAL_FILTER);
  };

  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 32,
          },
        ]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
      >
        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onFilterPress={() => setFilterModalVisible(true)}
          filter={filter}
          onFilterChange={setFilter}
          onApply={handleFilterApply}
          onReset={handleFilterReset}
          filterModalVisible={filterModalVisible}
          setFilterModalVisible={setFilterModalVisible}
          tint={tint}
          bg={cardBg}
          textColor={text}
          mutedColor={muted}
        />

        <View style={styles.grid}>
          {filteredProducts.map((product, index) => (
            <View key={product.id} style={[styles.cardWrapper, { width: cardWidth }]}>
              <ProductCard
                product={product}
                index={index}
                onPress={() => handleProductPress(product)}
                accentColor={tint}
                cardBg={cardBg}
                textColor={text}
                mutedColor={muted}
                showWishlist
                isInWishlist={isInWishlist(product.id)}
                onWishlistToggle={() => toggleWishlist(product)}
              />
            </View>
          ))}
        </View>

        {filteredProducts.length === 0 && (
          <View style={styles.empty}>
            <Text 
            className='text-2xl bg-red-200'
            style={[styles.emptyText, { color: muted }]}>
              No products match your search
            </Text>
          </View>
        )}
      </ScrollView>

      <ProductDetailSheet
        product={selectedProduct}
        visible={detailVisible}
        onClose={() => {
          setDetailVisible(false);
          setSelectedProduct(null);
        }}
        accentColor={tint}
        bg={background}
        textColor={text}
        mutedColor={muted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  cardWrapper: {
    marginBottom: 12,
  },
  empty: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
});
