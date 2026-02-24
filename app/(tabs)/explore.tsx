import React, { useState } from 'react'
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Dimensions,
  TouchableOpacity,
  Image,
  TextInput,
  StyleSheet,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Search, MapPin, ChevronRight, Star } from 'lucide-react-native'

const { width } = Dimensions.get('window')

const heroSlides = [
  {
    id: '1',
    title: 'Urban Adventures',
    subtitle: 'Explore the city lights',
    image:
      'https://images.unsplash.com/photo-1681118143080-fca9c5209a43?w=900',
  },
  {
    id: '2',
    title: 'Nature Escapes',
    subtitle: 'Find your peace',
    image:
      'https://images.unsplash.com/photo-1600675608140-991fcf38cc6e?w=900',
  },
  {
    id: '3',
    title: 'VR Experiences',
    subtitle: 'Dive into new worlds',
    image:
      'https://images.unsplash.com/photo-1559077138-3e27e1cdb95a?w=900',
  },
]

const categories = [
  {
    id: 1,
    title: 'Explore',
    image:
      'https://images.pexels.com/photos/36113085/pexels-photo-36113085.jpeg',
  },
  {
    id: 2,
    title: 'Discover',
    image:
      'https://images.pexels.com/photos/36059133/pexels-photo-36059133.jpeg',
  },
  {
    id: 3,
    title: 'Experience',
    image:
      'https://images.pexels.com/photos/36100143/pexels-photo-36100143.jpeg',
  },
  {
    id: 4,
    title: 'Adventure',
    image:
      'https://images.pexels.com/photos/16726163/pexels-photo-16726163.jpeg',
  },
]

export default function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSlide, setActiveSlide] = useState(0)

  const renderHeroItem = ({ item }: any) => (
    <View style={styles.heroContainer}>
      <Image source={{ uri: item.image }} style={styles.heroImage} />
      <View style={styles.heroOverlay}>
        <Text style={styles.heroTitle}>{item.title}</Text>
        <Text style={styles.heroSubtitle}>{item.subtitle}</Text>
      </View>
    </View>
  )

  const renderCategoryItem = ({ item }: any) => (
    <TouchableOpacity style={styles.categoryWrapper}>
      <View style={styles.categoryCard}>
        <Image source={{ uri: item.image }} style={styles.categoryImage} />
        <View style={styles.categoryOverlay} />
        <View style={styles.categoryContent}>
          <View style={styles.ratingRow}>
            <Star size={12} color="#fbbf24" fill="#fbbf24" />
            <Text style={styles.ratingText}>4.8</Text>
          </View>
          <Text style={styles.categoryTitle}>{item.title}</Text>
        </View>
      </View>
    </TouchableOpacity>
  )

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Welcome back,</Text>
            <Text style={styles.username}>Traveler</Text>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <Search size={20} color="gray" />
            <TextInput
              style={styles.searchInput}
              placeholder="Where to next?"
              placeholderTextColor="gray"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <View style={{ marginTop: 32 }}>
          <FlatList
            data={heroSlides}
            renderItem={renderHeroItem}
            keyExtractor={(item) => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            snapToInterval={width}
            decelerationRate="fast"
            onMomentumScrollEnd={(e) => {
              const index = Math.round(
                e.nativeEvent.contentOffset.x / width
              )
              setActiveSlide(index)
            }}
          />

          <View style={styles.dotsContainer}>
            {heroSlides.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === activeSlide && styles.activeDot,
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity style={styles.seeAll}>
              <Text style={styles.seeAllText}>See all</Text>
              <ChevronRight size={16} color="#006C6A" />
            </TouchableOpacity>
          </View>

          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Destinations</Text>

          {[1, 2, 3].map((item) => (
            <TouchableOpacity key={item} style={{ marginBottom: 16 }}>
              <View style={styles.destinationCard}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1681118143080-fca9c5209a43?w=900',
                  }}
                  style={styles.destinationImage}
                />
                <View style={styles.destinationContent}>
                  <View>
                    <Text style={styles.destinationTitle}>
                      Kyoto, Japan
                    </Text>
                    <View style={styles.locationRow}>
                      <MapPin size={14} color="#6b7280" />
                      <Text style={styles.locationText}>Asia</Text>
                    </View>
                  </View>

                  <View style={styles.priceBadge}>
                    <Text style={styles.priceText}>$1,200</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  welcome: {
    fontSize: 14,
    color: '#6b7280',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  searchContainer: {
    paddingHorizontal: 24,
    marginTop: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  heroContainer: {
    width: width,
    height: 220,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  heroTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  heroSubtitle: {
    color: '#ddd',
    fontSize: 14,
    marginTop: 4,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#d1d5db',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 20,
    backgroundColor: '#006C6A',
  },
  section: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    color: '#006C6A',
    marginRight: 4,
  },
  categoryWrapper: {
    marginRight: 16,
    width: 140,
  },
  categoryCard: {
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  categoryOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  categoryContent: {
    position: 'absolute',
    bottom: 12,
    left: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 4,
  },
  categoryTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
  },
  destinationCard: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  destinationImage: {
    width: '100%',
    height: 140,
    
  },
  destinationContent: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  destinationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  locationText: {
    marginLeft: 4,
    color: '#6b7280',
  },
  priceBadge: {
    backgroundColor: '#e6f4f3',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  priceText: {
    color: '#006C6A',
    fontWeight: 'bold',
  },
})