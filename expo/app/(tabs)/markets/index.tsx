import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, TextInput } from 'react-native';
import { Search, SlidersHorizontal } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { mockMarkets } from '@/mocks/markets';
import { MarketOpportunity, Classification, MarketCategory } from '@/constants/types';
import OpportunityCard from '@/components/OpportunityCard';

const FILTERS: { label: string; value: Classification | 'ALL' }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'Paper Trade', value: 'PAPER TRADE' },
  { label: 'Watchlist', value: 'WATCHLIST' },
  { label: 'No-Trade', value: 'NO-TRADE' },
];

const CATEGORIES: { label: string; value: MarketCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Politics', value: 'politics' },
  { label: 'Crypto', value: 'crypto' },
  { label: 'Sports', value: 'sports' },
  { label: 'Policy', value: 'policy' },
  { label: 'Tech', value: 'tech' },
  { label: 'Economics', value: 'economics' },
];

export default function MarketsScreen() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<Classification | 'ALL'>('ALL');
  const [activeCategory, setActiveCategory] = useState<MarketCategory | 'all'>('all');

  const filteredMarkets = mockMarkets.filter((m) => {
    if (activeFilter !== 'ALL' && m.classification !== activeFilter) return false;
    if (activeCategory !== 'all' && m.category !== activeCategory) return false;
    if (searchQuery && !m.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const renderItem = useCallback(({ item }: { item: MarketOpportunity }) => (
    <OpportunityCard market={item} />
  ), []);

  return (
    <View style={styles.root}>
      <View style={styles.searchBar}>
        <Search color={Colors.textTertiary} size={16} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search markets..."
          placeholderTextColor={Colors.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
          testID="market-search"
        />
      </View>

      <FlatList
        data={filteredMarkets}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.filtersContainer}>
            <FlatList
              data={FILTERS}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item: f }) => (
                <Pressable
                  style={[styles.filterChip, activeFilter === f.value && styles.filterChipActive]}
                  onPress={() => setActiveFilter(f.value)}
                >
                  <Text style={[styles.filterChipText, activeFilter === f.value && styles.filterChipTextActive]}>
                    {f.label}
                  </Text>
                </Pressable>
              )}
              keyExtractor={(f) => f.value}
              contentContainerStyle={styles.filterRow}
            />
            <FlatList
              data={CATEGORIES}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item: c }) => (
                <Pressable
                  style={[styles.catChip, activeCategory === c.value && styles.catChipActive]}
                  onPress={() => setActiveCategory(c.value)}
                >
                  <Text style={[styles.catChipText, activeCategory === c.value && styles.catChipTextActive]}>
                    {c.label}
                  </Text>
                </Pressable>
              )}
              keyExtractor={(c) => c.value}
              contentContainerStyle={styles.filterRow}
            />
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <SlidersHorizontal color={Colors.textTertiary} size={32} />
            <Text style={styles.emptyText}>No markets match your filters</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 14,
    paddingVertical: 10,
    fontFamily: 'monospace',
  },
  filtersContainer: {
    gap: 6,
    marginBottom: 12,
  },
  filterRow: {
    paddingHorizontal: 16,
    gap: 6,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  filterChipActive: {
    backgroundColor: Colors.cyanDim,
    borderColor: Colors.cyan,
  },
  filterChipText: {
    color: Colors.textTertiary,
    fontSize: 11,
    fontWeight: '600' as const,
    fontFamily: 'monospace',
  },
  filterChipTextActive: {
    color: Colors.cyan,
  },
  catChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  catChipActive: {
    borderColor: Colors.textSecondary,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  catChipText: {
    color: Colors.textTertiary,
    fontSize: 10,
    fontWeight: '600' as const,
  },
  catChipTextActive: {
    color: Colors.textPrimary,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    gap: 12,
  },
  emptyText: {
    color: Colors.textTertiary,
    fontSize: 14,
    fontFamily: 'monospace',
  },
});
