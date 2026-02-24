import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, Heart, Star, ShoppingCart } from "lucide-react-native";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = (width - 60) / 2;

const PRODUCTS = [
  { id: 1, title: "Wireless Headphones", price: 149.99, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", rating: 4.8 },
  { id: 2, title: "Apple Watch Series 9", price: 399, category: "Electronics", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500", rating: 4.9 },
  { id: 3, title: "Nike Air Zoom Shoes", price: 129.99, category: "Fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", rating: 4.7 },
  { id: 4, title: "Smart TV 55 inch", price: 549, category: "Electronics", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829f1?w=500", rating: 4.6 },
  { id: 5, title: "Leather Bag", price: 89.99, category: "Fashion", image: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=500", rating: 4.5 },
  { id: 6, title: "Robot Vacuum", price: 299, category: "Home", image: "https://images.unsplash.com/photo-1618321846995-9d7d9d12d6d0?w=500", rating: 4.5 },
];

const CATEGORIES = ["All", "Electronics", "Fashion", "Home"];

export default function ShopScreen() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const addToCart = (id: number) => {
    setCart((prev) => [...prev, id]);
  };

  const renderProduct = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={() => toggleFavorite(item.id)}
      >
        <Heart
          size={18}
          color="#fff"
          fill={favorites.includes(item.id) ? "#ff4d4f" : "transparent"}
        />
      </TouchableOpacity>

      <View style={styles.cardContent}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>

        <View style={styles.ratingRow}>
          <Star size={14} color="#fbbf24" fill="#fbbf24" />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          <TouchableOpacity
            style={styles.cartButton}
            onPress={() => addToCart(item.id)}
          >
            <ShoppingCart size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* HEADER */}
        <View style={styles.headerRow}>
          <Text style={styles.header}>Discover</Text>

          <View>
            <ShoppingCart size={26} color="#111827" />
            {cart.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cart.length}</Text>
              </View>
            )}
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.searchContainer}>
          <Search size={18} color="#6b7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            value={search}
            onChangeText={setSearch}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* CATEGORIES */}
        <View style={styles.categoriesRow}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[
                styles.categoryButton,
                selectedCategory === cat && styles.activeCategory,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat && styles.activeCategoryText,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* LIST */}
        <FlatList
          data={filteredProducts}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No products found</Text>
              <Text style={styles.emptySubtitle}>
                Try changing search or category
              </Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f8fafc" },
  container: { flex: 1, paddingHorizontal: 20 },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  header: { fontSize: 30, fontWeight: "700", color: "#111827" },

  badge: {
    position: "absolute",
    right: -8,
    top: -6,
    backgroundColor: "#ef4444",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "600" },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  searchInput: { marginLeft: 10, flex: 1, fontSize: 15 },

  categoriesRow: {
    flexDirection: "row",
    marginTop: 16,
    marginBottom: 10,
  },
  categoryButton: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#e5e7eb",
    marginRight: 10,
  },
  activeCategory: { backgroundColor: "#4f46e5" },
  categoryText: { fontSize: 14, fontWeight: "600", color: "#374151" },
  activeCategoryText: { color: "#fff" },

  listContent: { paddingTop: 10, paddingBottom: 100 },
  columnWrapper: { justifyContent: "space-between", marginBottom: 16 },

  card: {
    width: ITEM_WIDTH,
    backgroundColor: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  image: { width: "100%", height: 150 },

  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 6,
    borderRadius: 20,
  },

  cardContent: { padding: 12 },
  title: { fontSize: 14, fontWeight: "600", marginBottom: 6 },
  ratingRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  ratingText: { marginLeft: 4, fontSize: 12, color: "#6b7280" },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: { fontSize: 16, fontWeight: "700", color: "#4f46e5" },

  cartButton: {
    backgroundColor: "#4f46e5",
    padding: 8,
    borderRadius: 10,
  },

  emptyContainer: { marginTop: 120, alignItems: "center" },
  emptyTitle: { fontSize: 20, fontWeight: "700" },
  emptySubtitle: { fontSize: 14, color: "#6b7280", marginTop: 8 },
});