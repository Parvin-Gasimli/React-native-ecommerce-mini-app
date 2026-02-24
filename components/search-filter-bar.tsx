import React from 'react';
import { View, TextInput, StyleSheet, Pressable, Text, Modal } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Slider from '@react-native-community/slider';
import Animated, { FadeIn } from 'react-native-reanimated';
import { CATEGORIES } from '@/data/products';
import { FilterState, SortOption } from '@/types/product';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Popular' },
];

interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onFilterPress: () => void;
  filter: FilterState;
  onFilterChange: (f: FilterState) => void;
  onApply: () => void;
  onReset: () => void;
  filterModalVisible: boolean;
  setFilterModalVisible: (v: boolean) => void;
  tint: string;
  bg: string;
  textColor: string;
  mutedColor: string;
}

export function SearchFilterBar({
  searchQuery,
  onSearchChange,
  onFilterPress,
  filter,
  onFilterChange,
  onApply,
  onReset,
  filterModalVisible,
  setFilterModalVisible,
  tint,
  bg,
  textColor,
  mutedColor,
}: SearchFilterBarProps) {
  const maxPrice = 350;

  return (
    <View style={styles.container}>
      <View style={[styles.searchRow, { backgroundColor: bg }]}>
        <MaterialIcons name="search" size={20} color={mutedColor} style={styles.searchIcon} />
        <TextInput
          style={[styles.input, { color: textColor }]}
          placeholder="Search products..."
          placeholderTextColor={mutedColor}
          value={searchQuery}
          onChangeText={onSearchChange}
        />
        <Pressable
          onPress={onFilterPress}
          style={[styles.filterBtn, { backgroundColor: tint + '20' }]}
        >
          <MaterialIcons name="tune" size={22} color={tint} />
        </Pressable>
      </View>

      <Modal
        visible={filterModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setFilterModalVisible(false)}
        >
            <Animated.View
              entering={FadeIn.duration(200)}
              style={[styles.modalContent, { backgroundColor: bg }]}
              onStartShouldSetResponder={() => true}
            >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: textColor }]}>Filters</Text>
              <Pressable onPress={() => setFilterModalVisible(false)} hitSlop={12}>
                <MaterialIcons name="close" size={24} color={mutedColor} />
              </Pressable>
            </View>

            <Text style={[styles.sectionLabel, { color: mutedColor }]}>Category</Text>
            <View style={styles.categoryRow}>
              {CATEGORIES.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => onFilterChange({ ...filter, category: item })}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: filter.category === item ? tint + '30' : tint + '12',
                      borderColor: filter.category === item ? tint : 'transparent',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      { color: filter.category === item ? tint : textColor },
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.sectionLabel, { color: mutedColor }]}>
              Price range: ${filter.priceMin} - ${filter.priceMax}
            </Text>
            <View style={styles.sliderWrap}>
              <Text style={[styles.sliderLabel, { color: mutedColor }]}>Min</Text>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={filter.priceMax - 10}
                step={10}
                value={filter.priceMin}
                onValueChange={(v) => {
                  const newMin = Math.round(v);
                  onFilterChange({
                    ...filter,
                    priceMin: newMin,
                    priceMax: Math.max(filter.priceMax, newMin + 10),
                  });
                }}
                minimumTrackTintColor={tint}
                maximumTrackTintColor={tint + '40'}
                thumbTintColor={tint}
              />
            </View>
            <View style={styles.sliderWrap}>
              <Text style={[styles.sliderLabel, { color: mutedColor }]}>Max</Text>
              <Slider
                style={styles.slider}
                minimumValue={filter.priceMin + 10}
                maximumValue={maxPrice}
                step={10}
                value={filter.priceMax}
                onValueChange={(v) => {
                  const newMax = Math.round(v);
                  onFilterChange({
                    ...filter,
                    priceMax: newMax,
                    priceMin: Math.min(filter.priceMin, newMax - 10),
                  });
                }}
                minimumTrackTintColor={tint}
                maximumTrackTintColor={tint + '40'}
                thumbTintColor={tint}
              />
            </View>

            <Text style={[styles.sectionLabel, { color: mutedColor }]}>Sort by</Text>
            <View style={styles.sortOptions}>
              {SORT_OPTIONS.map((opt) => (
                <Pressable
                  key={opt.value}
                  onPress={() => onFilterChange({ ...filter, sort: opt.value })}
                  style={[
                    styles.sortOption,
                    {
                      backgroundColor: filter.sort === opt.value ? tint + '20' : tint + '08',
                      borderColor: filter.sort === opt.value ? tint : 'transparent',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.sortOptionText,
                      { color: filter.sort === opt.value ? tint : textColor },
                    ]}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.modalActions}>
              <Pressable
                onPress={() => {
                  onReset();
                  setFilterModalVisible(false);
                }}
                style={[styles.actionBtn, styles.resetBtn, { borderColor: mutedColor }]}
              >
                <Text style={[styles.resetBtnText, { color: mutedColor }]}>Reset</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  onApply();
                  setFilterModalVisible(false);
                }}
                style={[styles.actionBtn, styles.applyBtn, { backgroundColor: tint }]}
              >
                <Text style={styles.applyBtnText}>Apply</Text>
              </Pressable>
            </View>
          </Animated.View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  sectionLabel: {
    fontSize: 14,
    marginBottom: 10,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1.5,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  sliderWrap: {
    marginBottom: 12,
  },
  sliderLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sortOptions: {
    gap: 10,
    marginBottom: 24,
  },
  sortOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  sortOptionText: {
    fontSize: 15,
    fontWeight: '500',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
  },
  resetBtnText: {
    fontSize: 16,
    fontWeight: '600',
  },
  applyBtn: {},
  applyBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
