import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Brain, BarChart3, Clock, DollarSign, AlertTriangle } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { mockMarkets } from '@/mocks/markets';
import RadialGauge from '@/components/RadialGauge';
import ClassificationBadge from '@/components/ClassificationBadge';
import Sparkline from '@/components/Sparkline';

export default function MarketDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const market = mockMarkets.find((m) => m.id === id);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  if (!market) {
    return (
      <View style={styles.root}>
        <Stack.Screen options={{ title: 'Not Found' }} />
        <View style={styles.emptyState}>
          <AlertTriangle color={Colors.amber} size={40} />
          <Text style={styles.emptyText}>Market not found</Text>
        </View>
      </View>
    );
  }

  const edgeColor = market.edgeEstimate >= 0 ? Colors.cyan : Colors.coral;
  const edgePrefix = market.edgeEstimate >= 0 ? '+' : '';
  const sparklineColor = market.classification === 'PAPER TRADE' ? Colors.cyan
    : market.classification === 'WATCHLIST' ? Colors.amber : Colors.textTertiary;

  return (
    <View style={styles.root}>
      <Stack.Screen
        options={{
          title: market.category.toUpperCase(),
          headerTitleStyle: {
            fontFamily: 'monospace',
            fontSize: 12,
            letterSpacing: 1.5,
            color: Colors.textSecondary,
            fontWeight: '700' as const,
          },
        }}
      />
      <Animated.ScrollView
        style={[styles.scroll, { opacity: fadeAnim }]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleCard}>
          <Text style={styles.title}>{market.title}</Text>
          <View style={styles.titleMeta}>
            <ClassificationBadge classification={market.classification} />
            <View style={styles.updatedWrap}>
              <Clock color={Colors.textTertiary} size={10} />
              <Text style={styles.updated}>{market.lastUpdated}</Text>
            </View>
          </View>
        </View>

        <View style={styles.scoreRow}>
          <View style={styles.scoreCard}>
            <RadialGauge score={market.opportunityScore} size={72} />
            <Text style={styles.scoreLabel}>OPP SCORE</Text>
          </View>
          <View style={styles.edgeCard}>
            <Text style={[styles.edgeValue, { color: edgeColor }]}>
              {edgePrefix}{market.edgeEstimate.toFixed(1)}%
            </Text>
            <Text style={styles.edgeLabel}>EDGE ESTIMATE</Text>
          </View>
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>PRICE MOVEMENT</Text>
          <Sparkline data={market.sparkline} width={320} height={80} color={sparklineColor} />
        </View>

        <View style={styles.probCard}>
          <Text style={styles.probTitle}>PROBABILITY ANALYSIS</Text>
          <View style={styles.probRow}>
            <View style={styles.probItem}>
              <Text style={styles.probLabel}>Market Price</Text>
              <Text style={styles.probValue}>{(market.marketProbability * 100).toFixed(1)}%</Text>
              <View style={styles.probBar}>
                <View style={[styles.probBarFill, { width: `${market.marketProbability * 100}%`, backgroundColor: Colors.textSecondary }]} />
              </View>
            </View>
            <View style={styles.probItem}>
              <Text style={styles.probLabel}>AI Fair Value</Text>
              <Text style={[styles.probValue, { color: Colors.cyan }]}>{(market.fairProbability * 100).toFixed(1)}%</Text>
              <View style={styles.probBar}>
                <View style={[styles.probBarFill, { width: `${market.fairProbability * 100}%`, backgroundColor: Colors.cyan }]} />
              </View>
            </View>
          </View>
        </View>

        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <DollarSign color={Colors.amber} size={16} />
            <Text style={styles.metricValue}>{market.volume24h}</Text>
            <Text style={styles.metricLabel}>24h Volume</Text>
          </View>
          <View style={styles.metricCard}>
            <BarChart3 color={Colors.cyan} size={16} />
            <Text style={styles.metricValue}>{(market.currentPrice * 100).toFixed(0)}¢</Text>
            <Text style={styles.metricLabel}>Current Price</Text>
          </View>
        </View>

        <View style={styles.aiCard}>
          <View style={styles.aiHeader}>
            <Brain color={Colors.purple} size={16} />
            <Text style={styles.aiTitle}>AI ANALYSIS</Text>
          </View>
          <Text style={styles.aiText}>{market.aiSummary}</Text>
        </View>

        <View style={styles.disclaimer}>
          <AlertTriangle color={Colors.amber} size={14} />
          <Text style={styles.disclaimerText}>
            Research analysis only. Not financial advice. No real positions.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyText: {
    color: Colors.textSecondary,
    fontSize: 16,
    fontFamily: 'monospace',
  },
  titleCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 16,
    marginBottom: 12,
    gap: 10,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '700' as const,
    lineHeight: 24,
  },
  titleMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  updatedWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  updated: {
    color: Colors.textTertiary,
    fontSize: 11,
    fontFamily: 'monospace',
  },
  scoreRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  scoreCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  scoreLabel: {
    color: Colors.textTertiary,
    fontSize: 9,
    fontWeight: '700' as const,
    letterSpacing: 1,
    fontFamily: 'monospace',
  },
  edgeCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  edgeValue: {
    fontSize: 28,
    fontWeight: '800' as const,
    fontFamily: 'monospace',
  },
  edgeLabel: {
    color: Colors.textTertiary,
    fontSize: 9,
    fontWeight: '700' as const,
    letterSpacing: 1,
    fontFamily: 'monospace',
  },
  chartCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 16,
    marginBottom: 12,
    gap: 12,
    alignItems: 'center',
  },
  chartTitle: {
    color: Colors.textTertiary,
    fontSize: 10,
    fontWeight: '700' as const,
    letterSpacing: 1.5,
    fontFamily: 'monospace',
    alignSelf: 'flex-start',
  },
  probCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  probTitle: {
    color: Colors.textTertiary,
    fontSize: 10,
    fontWeight: '700' as const,
    letterSpacing: 1.5,
    fontFamily: 'monospace',
  },
  probRow: {
    gap: 14,
  },
  probItem: {
    gap: 4,
  },
  probLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '500' as const,
  },
  probValue: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  probBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  probBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  metricCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 14,
    alignItems: 'center',
    gap: 6,
  },
  metricValue: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  metricLabel: {
    color: Colors.textTertiary,
    fontSize: 9,
    fontWeight: '600' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  aiCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 16,
    marginBottom: 12,
    gap: 10,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aiTitle: {
    color: Colors.textTertiary,
    fontSize: 10,
    fontWeight: '700' as const,
    letterSpacing: 1.5,
    fontFamily: 'monospace',
  },
  aiText: {
    color: Colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 8,
    backgroundColor: Colors.amberDim,
    borderWidth: 1,
    borderColor: 'rgba(255,184,0,0.2)',
  },
  disclaimerText: {
    color: Colors.amber,
    fontSize: 11,
    flex: 1,
    lineHeight: 16,
    fontWeight: '500' as const,
  },
});
