import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { TrendingUp, TrendingDown, Target, Award, BarChart3 } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { mockPortfolioStats, mockMarkets } from '@/mocks/markets';

const paperTrades = mockMarkets.filter(m => m.classification === 'PAPER TRADE');

export default function PortfolioScreen() {
  const pnlColor = mockPortfolioStats.totalPnL >= 0 ? Colors.green : Colors.coral;
  const PnlIcon = mockPortfolioStats.totalPnL >= 0 ? TrendingUp : TrendingDown;

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.heroCard}>
        <Text style={styles.heroLabel}>TOTAL PAPER P&L</Text>
        <View style={styles.heroRow}>
          <PnlIcon color={pnlColor} size={28} />
          <Text style={[styles.heroValue, { color: pnlColor }]}>
            +${mockPortfolioStats.totalPnL.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
        </View>
        <Text style={styles.heroSubtext}>Since inception — Research mode only</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <View style={[styles.statIconWrap, { backgroundColor: Colors.cyanDim }]}>
            <Target color={Colors.cyan} size={16} />
          </View>
          <Text style={styles.statValue}>{mockPortfolioStats.activePositions}</Text>
          <Text style={styles.statLabel}>Active Positions</Text>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIconWrap, { backgroundColor: Colors.amberDim }]}>
            <BarChart3 color={Colors.amber} size={16} />
          </View>
          <Text style={styles.statValue}>{mockPortfolioStats.brierScore.toFixed(3)}</Text>
          <Text style={styles.statLabel}>Brier Score</Text>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIconWrap, { backgroundColor: Colors.greenDim }]}>
            <Award color={Colors.green} size={16} />
          </View>
          <Text style={[styles.statValue, { color: Colors.cyan }]}>{mockPortfolioStats.calibrationGrade}</Text>
          <Text style={styles.statLabel}>Calibration</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>ACTIVE PAPER TRADES</Text>

      {paperTrades.map((trade) => (
        <View key={trade.id} style={styles.tradeCard}>
          <View style={styles.tradeHeader}>
            <Text style={styles.tradeTitle} numberOfLines={2}>{trade.title}</Text>
            <Text style={[styles.tradeEdge, { color: trade.edgeEstimate >= 0 ? Colors.cyan : Colors.coral }]}>
              {trade.edgeEstimate >= 0 ? '+' : ''}{trade.edgeEstimate.toFixed(1)}%
            </Text>
          </View>
          <View style={styles.tradeMetaRow}>
            <View style={styles.tradeMeta}>
              <Text style={styles.tradeMetaLabel}>Entry</Text>
              <Text style={styles.tradeMetaValue}>{(trade.currentPrice * 100).toFixed(0)}¢</Text>
            </View>
            <View style={styles.tradeMeta}>
              <Text style={styles.tradeMetaLabel}>Fair</Text>
              <Text style={styles.tradeMetaValue}>{(trade.fairProbability * 100).toFixed(1)}%</Text>
            </View>
            <View style={styles.tradeMeta}>
              <Text style={styles.tradeMetaLabel}>Score</Text>
              <Text style={[styles.tradeMetaValue, { color: Colors.green }]}>{trade.opportunityScore}</Text>
            </View>
            <View style={styles.tradeMeta}>
              <Text style={styles.tradeMetaLabel}>Vol</Text>
              <Text style={styles.tradeMetaValue}>{trade.volume24h}</Text>
            </View>
          </View>
        </View>
      ))}

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          All positions are paper trades for research purposes only. No real money is at risk.
        </Text>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 16,
  },
  heroCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 20,
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  heroLabel: {
    color: Colors.textTertiary,
    fontSize: 11,
    fontWeight: '700' as const,
    letterSpacing: 1.5,
    fontFamily: 'monospace',
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroValue: {
    fontSize: 32,
    fontWeight: '800' as const,
    fontFamily: 'monospace',
  },
  heroSubtext: {
    color: Colors.textTertiary,
    fontSize: 11,
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
    alignItems: 'center',
    gap: 6,
  },
  statIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  statLabel: {
    color: Colors.textTertiary,
    fontSize: 9,
    fontWeight: '600' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  sectionTitle: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '700' as const,
    letterSpacing: 1.5,
    fontFamily: 'monospace',
    marginBottom: 10,
  },
  tradeCard: {
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 14,
    marginBottom: 8,
    gap: 10,
  },
  tradeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  tradeTitle: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '600' as const,
    flex: 1,
    lineHeight: 18,
  },
  tradeEdge: {
    fontSize: 15,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  tradeMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.surfaceBorder,
  },
  tradeMeta: {
    alignItems: 'center',
    gap: 2,
  },
  tradeMetaLabel: {
    color: Colors.textTertiary,
    fontSize: 9,
    fontWeight: '600' as const,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tradeMetaValue: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '600' as const,
    fontFamily: 'monospace',
  },
  disclaimer: {
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: Colors.amberDim,
    borderWidth: 1,
    borderColor: 'rgba(255,184,0,0.2)',
  },
  disclaimerText: {
    color: Colors.amber,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
    fontWeight: '500' as const,
  },
});
