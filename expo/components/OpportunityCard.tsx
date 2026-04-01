import React, { useCallback, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import Colors from '@/constants/colors';
import { MarketOpportunity } from '@/constants/types';
import RadialGauge from './RadialGauge';
import Sparkline from './Sparkline';
import ClassificationBadge from './ClassificationBadge';

interface OpportunityCardProps {
  market: MarketOpportunity;
}

function getSparklineColor(classification: string): string {
  switch (classification) {
    case 'PAPER TRADE': return Colors.cyan;
    case 'WATCHLIST': return Colors.amber;
    default: return Colors.textTertiary;
  }
}

export default React.memo(function OpportunityCard({ market }: OpportunityCardProps) {
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  }, [scaleAnim]);

  const onPressOut = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  }, [scaleAnim]);

  const handlePress = useCallback(() => {
    router.push({ pathname: '/market-detail', params: { id: market.id } });
  }, [router, market.id]);

  const edgeColor = market.edgeEstimate >= 0 ? Colors.cyan : Colors.coral;
  const edgePrefix = market.edgeEstimate >= 0 ? '+' : '';

  return (
    <Animated.View style={[styles.cardWrapper, { transform: [{ scale: scaleAnim }] }]}>
      <Pressable
        style={styles.card}
        onPress={handlePress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        testID={`opportunity-card-${market.id}`}
      >
        <View style={styles.topRow}>
          <View style={styles.gaugeSection}>
            <RadialGauge score={market.opportunityScore} />
          </View>
          <View style={styles.titleSection}>
            <Text style={styles.title} numberOfLines={2}>{market.title}</Text>
            <View style={styles.metaRow}>
              <ClassificationBadge classification={market.classification} />
              <Text style={styles.updated}>{market.lastUpdated}</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.statsSection}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Edge</Text>
              <Text style={[styles.statValue, { color: edgeColor }]}>
                {edgePrefix}{market.edgeEstimate.toFixed(1)}%
              </Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Price</Text>
              <Text style={styles.statValueMono}>{(market.currentPrice * 100).toFixed(0)}¢</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Vol</Text>
              <Text style={styles.statValueMono}>{market.volume24h}</Text>
            </View>
          </View>
          <Sparkline
            data={market.sparkline}
            width={80}
            height={30}
            color={getSparklineColor(market.classification)}
          />
        </View>
      </Pressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  cardWrapper: {
    marginHorizontal: 16,
    marginBottom: 10,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 14,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  gaugeSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleSection: {
    flex: 1,
    gap: 6,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 19,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  updated: {
    color: Colors.textTertiary,
    fontSize: 11,
    fontFamily: 'monospace',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.surfaceBorder,
  },
  statsSection: {
    flexDirection: 'row',
    gap: 16,
  },
  stat: {
    gap: 2,
  },
  statLabel: {
    color: Colors.textTertiary,
    fontSize: 10,
    fontWeight: '500' as const,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 13,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  statValueMono: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '600' as const,
    fontFamily: 'monospace',
  },
});
