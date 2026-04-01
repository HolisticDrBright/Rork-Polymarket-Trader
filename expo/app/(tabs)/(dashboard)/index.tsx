import React, { useCallback, useState, useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  RefreshControl,
  Animated,
  useWindowDimensions,
  Pressable,
} from 'react-native';
import { Activity, Zap, Target, TrendingUp, TrendingDown, CheckCircle, XCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { mockMarkets, mockPortfolioStats, mockRegime, mockQuickStats, mockPortfolioGrowth, mockActiveTrades } from '@/mocks/markets';
import OpportunityCard from '@/components/OpportunityCard';
import PortfolioChart from '@/components/PortfolioChart';

function getConfidenceColor(confidence: string): string {
  switch (confidence) {
    case 'high': return Colors.green;
    case 'medium': return Colors.amber;
    case 'low': return Colors.coral;
    default: return Colors.textTertiary;
  }
}

const quickStatIcons = [
  Activity,
  Zap,
  Target,
];

export default function DashboardScreen() {
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const scrollY = useRef(new Animated.Value(0)).current;
  const { width: screenWidth } = useWindowDimensions();

  const chartWidth = useMemo(() => screenWidth - 60, [screenWidth]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  }, []);

  const pnlColor = mockPortfolioStats.totalPnL >= 0 ? Colors.green : Colors.coral;
  const pnlPrefix = mockPortfolioStats.totalPnL >= 0 ? '+' : '';
  const todayColor = mockPortfolioStats.todayPnL >= 0 ? Colors.green : Colors.coral;
  const todayPrefix = mockPortfolioStats.todayPnL >= 0 ? '+' : '';
  const winRate = mockPortfolioStats.wins + mockPortfolioStats.losses > 0
    ? ((mockPortfolioStats.wins / (mockPortfolioStats.wins + mockPortfolioStats.losses)) * 100).toFixed(1)
    : '0';

  return (
    <View style={styles.root}>
      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.cyan}
            colors={[Colors.cyan]}
          />
        }
      >
        <View style={styles.regimeBanner}>
          <View style={styles.regimeLeft}>
            <View style={[styles.regimeDot, { backgroundColor: getConfidenceColor(mockRegime.confidence) }]} />
            <Text style={styles.regimeLabel}>REGIME:</Text>
            <Text style={styles.regimeValue}>{mockRegime.label}</Text>
          </View>
          <View style={[styles.confidencePill, { backgroundColor: getConfidenceColor(mockRegime.confidence) + '1A' }]}>
            <Text style={[styles.confidenceText, { color: getConfidenceColor(mockRegime.confidence) }]}>
              {mockRegime.confidence.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.portfolioStrip}>
          <View style={styles.portfolioTopRow}>
            <View>
              <Text style={styles.portfolioLabel}>Paper P&L</Text>
              <Text style={[styles.portfolioPnl, { color: pnlColor }]}>
                {pnlPrefix}${mockPortfolioStats.totalPnL.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </Text>
            </View>
            <View style={styles.todayPnlBox}>
              <Text style={styles.todayLabel}>TODAY</Text>
              <View style={styles.todayRow}>
                {mockPortfolioStats.todayPnL >= 0 ? (
                  <ArrowUpRight color={todayColor} size={14} />
                ) : (
                  <ArrowDownRight color={todayColor} size={14} />
                )}
                <Text style={[styles.todayValue, { color: todayColor }]}>
                  {todayPrefix}${Math.abs(mockPortfolioStats.todayPnL).toFixed(2)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.metricsGrid}>
            <View style={styles.metricCell}>
              <View style={styles.metricIconRow}>
                <CheckCircle color={Colors.green} size={12} />
                <Text style={[styles.metricValue, { color: Colors.green }]}>{mockPortfolioStats.wins}</Text>
              </View>
              <Text style={styles.metricLabel}>Wins</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricCell}>
              <View style={styles.metricIconRow}>
                <XCircle color={Colors.coral} size={12} />
                <Text style={[styles.metricValue, { color: Colors.coral }]}>{mockPortfolioStats.losses}</Text>
              </View>
              <Text style={styles.metricLabel}>Losses</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricCell}>
              <Text style={[styles.metricValue, { color: Colors.textPrimary }]}>{winRate}%</Text>
              <Text style={styles.metricLabel}>Win Rate</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricCell}>
              <Text style={[styles.metricValue, { color: Colors.cyan }]}>
                {mockPortfolioStats.roi >= 0 ? '+' : ''}{mockPortfolioStats.roi}%
              </Text>
              <Text style={styles.metricLabel}>ROI</Text>
            </View>
          </View>

          <View style={styles.bottomMetrics}>
            <View style={styles.portfolioStatItem}>
              <Text style={styles.portfolioStatValue}>{mockPortfolioStats.activePositions}</Text>
              <Text style={styles.portfolioStatLabel}>Positions</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.portfolioStatItem}>
              <Text style={styles.portfolioStatValue}>{mockPortfolioStats.brierScore.toFixed(3)}</Text>
              <Text style={styles.portfolioStatLabel}>Brier</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.portfolioStatItem}>
              <Text style={[styles.portfolioStatValue, { color: Colors.cyan }]}>{mockPortfolioStats.calibrationGrade}</Text>
              <Text style={styles.portfolioStatLabel}>Calibration</Text>
            </View>
          </View>
        </View>

        <PortfolioChart data={mockPortfolioGrowth} width={chartWidth} height={160} />

        <View style={styles.quickStatsRow}>
          {mockQuickStats.map((stat, index) => {
            const IconComponent = quickStatIcons[index];
            return (
              <View key={stat.label} style={styles.quickStatCard}>
                <View style={styles.quickStatIconWrap}>
                  <IconComponent color={Colors.cyan} size={14} />
                </View>
                <Text style={styles.quickStatValue}>{stat.value}</Text>
                <Text style={styles.quickStatLabel}>{stat.label}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ACTIVE TRADES</Text>
          <Text style={styles.sectionCount}>{mockActiveTrades.length} positions</Text>
        </View>

        {mockActiveTrades.map((trade) => {
          const tradePnlColor = trade.pnl >= 0 ? Colors.green : Colors.coral;
          const pnlSign = trade.pnl >= 0 ? '+' : '';
          const priceChange = trade.currentPrice - trade.entryPrice;
          const isUp = priceChange >= 0;
          return (
            <Pressable key={trade.id} style={styles.tradeCard} testID={`trade-card-${trade.id}`}>
              <View style={styles.tradeTop}>
                <View style={styles.tradeLeft}>
                  <View style={[styles.directionBadge, { backgroundColor: trade.direction === 'YES' ? Colors.greenDim : Colors.coralDim }]}>
                    <Text style={[styles.directionText, { color: trade.direction === 'YES' ? Colors.green : Colors.coral }]}>
                      {trade.direction}
                    </Text>
                  </View>
                  <Text style={styles.tradeTitle} numberOfLines={1}>{trade.title}</Text>
                </View>
                <Text style={[styles.tradePnl, { color: tradePnlColor }]}>
                  {pnlSign}${Math.abs(trade.pnl).toFixed(0)}
                </Text>
              </View>
              <View style={styles.tradeBottom}>
                <View style={styles.tradeMetaItem}>
                  <Text style={styles.tradeMetaLabel}>Entry</Text>
                  <Text style={styles.tradeMetaValue}>{(trade.entryPrice * 100).toFixed(0)}¢</Text>
                </View>
                <View style={styles.tradeMetaItem}>
                  <Text style={styles.tradeMetaLabel}>Now</Text>
                  <View style={styles.tradeNowRow}>
                    {isUp ? (
                      <TrendingUp color={Colors.green} size={10} />
                    ) : (
                      <TrendingDown color={Colors.coral} size={10} />
                    )}
                    <Text style={[styles.tradeMetaValue, { color: isUp ? Colors.green : Colors.coral }]}>
                      {(trade.currentPrice * 100).toFixed(0)}¢
                    </Text>
                  </View>
                </View>
                <View style={styles.tradeMetaItem}>
                  <Text style={styles.tradeMetaLabel}>Size</Text>
                  <Text style={styles.tradeMetaValue}>${trade.size.toLocaleString()}</Text>
                </View>
                <View style={styles.tradeMetaItem}>
                  <Text style={styles.tradeMetaLabel}>Opened</Text>
                  <Text style={styles.tradeMetaValue}>{trade.enteredAt}</Text>
                </View>
              </View>
            </Pressable>
          );
        })}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>OPPORTUNITY FEED</Text>
          <Text style={styles.sectionCount}>{mockMarkets.length} markets</Text>
        </View>

        {mockMarkets.map((market) => (
          <OpportunityCard key={market.id} market={market} />
        ))}

        <View style={styles.bottomSpacer} />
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
    paddingTop: 4,
  },
  regimeBanner: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  regimeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  regimeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  regimeLabel: {
    color: Colors.textTertiary,
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 1,
    fontFamily: 'monospace',
  },
  regimeValue: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  confidencePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  confidenceText: {
    fontSize: 9,
    fontWeight: '700' as const,
    letterSpacing: 0.8,
    fontFamily: 'monospace',
  },
  portfolioStrip: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 14,
    gap: 12,
  },
  portfolioTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  portfolioLabel: {
    color: Colors.textTertiary,
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  portfolioPnl: {
    fontSize: 24,
    fontWeight: '800' as const,
    fontFamily: 'monospace',
  },
  todayPnlBox: {
    alignItems: 'flex-end',
    gap: 2,
  },
  todayLabel: {
    color: Colors.textTertiary,
    fontSize: 9,
    fontWeight: '700' as const,
    letterSpacing: 1,
    fontFamily: 'monospace',
  },
  todayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  todayValue: {
    fontSize: 15,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.surfaceBorder,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.surfaceBorder,
  },
  metricCell: {
    alignItems: 'center',
    gap: 3,
  },
  metricIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  metricLabel: {
    color: Colors.textTertiary,
    fontSize: 9,
    fontWeight: '600' as const,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  metricDivider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.surfaceBorder,
  },
  bottomMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  portfolioStatItem: {
    alignItems: 'center',
    gap: 2,
  },
  portfolioStatValue: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  portfolioStatLabel: {
    color: Colors.textTertiary,
    fontSize: 10,
    fontWeight: '500' as const,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: Colors.surfaceBorder,
  },
  quickStatsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16,
    gap: 8,
  },
  quickStatCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
    alignItems: 'center',
    gap: 4,
  },
  quickStatIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  quickStatValue: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  quickStatLabel: {
    color: Colors.textTertiary,
    fontSize: 9,
    fontWeight: '600' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 10,
    marginTop: 4,
  },
  sectionTitle: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '700' as const,
    letterSpacing: 1.5,
    fontFamily: 'monospace',
  },
  sectionCount: {
    color: Colors.textTertiary,
    fontSize: 11,
    fontFamily: 'monospace',
  },
  tradeCard: {
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
    gap: 10,
  },
  tradeTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  tradeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  directionBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
  },
  directionText: {
    fontSize: 10,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
    letterSpacing: 0.5,
  },
  tradeTitle: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '600' as const,
    flex: 1,
  },
  tradePnl: {
    fontSize: 14,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  tradeBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.surfaceBorder,
  },
  tradeMetaItem: {
    gap: 3,
  },
  tradeMetaLabel: {
    color: Colors.textTertiary,
    fontSize: 9,
    fontWeight: '600' as const,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  tradeMetaValue: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600' as const,
    fontFamily: 'monospace',
  },
  tradeNowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  bottomSpacer: {
    height: 20,
  },
});
