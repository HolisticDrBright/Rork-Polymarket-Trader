import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { BookOpen, Clock, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react-native';
import Colors from '@/constants/colors';

interface JournalEntry {
  id: string;
  timestamp: string;
  type: 'signal' | 'trade' | 'note' | 'regime';
  title: string;
  description: string;
  direction?: 'bullish' | 'bearish' | 'neutral';
}

const mockJournal: JournalEntry[] = [
  {
    id: '1',
    timestamp: '2026-04-01 14:22',
    type: 'trade',
    title: 'Entered Paper Position: Fed Rate Cut',
    description: 'Multi-agent consensus at 66.2% vs market 58%. Edge: +8.2%. Position sized at 2% of paper bankroll.',
    direction: 'bullish',
  },
  {
    id: '2',
    timestamp: '2026-04-01 13:10',
    type: 'signal',
    title: 'New Signal: BTC > $150K',
    description: 'Opportunity score jumped to 78. On-chain metrics shifted bullish. ETF flow data confirms momentum.',
    direction: 'bullish',
  },
  {
    id: '3',
    timestamp: '2026-04-01 11:45',
    type: 'regime',
    title: 'Regime Update: Information-Driven',
    description: 'Market regime classifier shifted from Noise-Driven to Information-Driven. Confidence: HIGH. Adjusting signal weights.',
    direction: 'neutral',
  },
  {
    id: '4',
    timestamp: '2026-03-31 22:30',
    type: 'note',
    title: 'Weekly Calibration Review',
    description: 'Brier score improved from 0.195 to 0.182. Calibration grade maintained at B+. Overconfidence bias in crypto markets noted.',
    direction: 'neutral',
  },
  {
    id: '5',
    timestamp: '2026-03-31 18:15',
    type: 'trade',
    title: 'Closed Paper Position: Senate Majority',
    description: 'Exited watchlist position after edge narrowed to <2%. Net paper P&L: +$42.50. Holding period: 3 days.',
    direction: 'bearish',
  },
  {
    id: '6',
    timestamp: '2026-03-31 14:00',
    type: 'signal',
    title: 'Signal Downgrade: OpenAI IPO',
    description: 'Reclassified from WATCHLIST to NO-TRADE. Market pricing converged to fair value. Edge: -1.2%.',
    direction: 'bearish',
  },
];

function getDirectionIcon(direction?: string) {
  switch (direction) {
    case 'bullish': return <ArrowUpRight color={Colors.cyan} size={14} />;
    case 'bearish': return <ArrowDownRight color={Colors.coral} size={14} />;
    default: return <Minus color={Colors.textTertiary} size={14} />;
  }
}

function getTypeColor(type: string): string {
  switch (type) {
    case 'trade': return Colors.cyan;
    case 'signal': return Colors.amber;
    case 'regime': return Colors.purple;
    case 'note': return Colors.textSecondary;
    default: return Colors.textTertiary;
  }
}

export default function JournalScreen() {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.headerCard}>
        <BookOpen color={Colors.cyan} size={20} />
        <View style={styles.headerTextWrap}>
          <Text style={styles.headerTitle}>Research Journal</Text>
          <Text style={styles.headerSub}>AI agent activity log & decision audit trail</Text>
        </View>
      </View>

      {mockJournal.map((entry, index) => (
        <View key={entry.id} style={styles.entryRow}>
          <View style={styles.timeline}>
            <View style={[styles.dot, { backgroundColor: getTypeColor(entry.type) }]} />
            {index < mockJournal.length - 1 && <View style={styles.line} />}
          </View>
          <View style={styles.entryCard}>
            <View style={styles.entryHeader}>
              <View style={[styles.typeBadge, { backgroundColor: getTypeColor(entry.type) + '1A' }]}>
                <Text style={[styles.typeBadgeText, { color: getTypeColor(entry.type) }]}>
                  {entry.type.toUpperCase()}
                </Text>
              </View>
              {getDirectionIcon(entry.direction)}
            </View>
            <Text style={styles.entryTitle}>{entry.title}</Text>
            <Text style={styles.entryDescription}>{entry.description}</Text>
            <View style={styles.entryFooter}>
              <Clock color={Colors.textTertiary} size={10} />
              <Text style={styles.entryTimestamp}>{entry.timestamp}</Text>
            </View>
          </View>
        </View>
      ))}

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
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 14,
    marginBottom: 20,
  },
  headerTextWrap: {
    flex: 1,
    gap: 2,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700' as const,
  },
  headerSub: {
    color: Colors.textTertiary,
    fontSize: 11,
  },
  entryRow: {
    flexDirection: 'row',
    gap: 12,
  },
  timeline: {
    alignItems: 'center',
    width: 16,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
  },
  line: {
    width: 1,
    flex: 1,
    backgroundColor: Colors.surfaceBorder,
    marginVertical: 2,
  },
  entryCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
    marginBottom: 8,
    gap: 6,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  typeBadgeText: {
    fontSize: 8,
    fontWeight: '700' as const,
    letterSpacing: 0.8,
    fontFamily: 'monospace',
  },
  entryTitle: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '600' as const,
    lineHeight: 18,
  },
  entryDescription: {
    color: Colors.textSecondary,
    fontSize: 11,
    lineHeight: 16,
  },
  entryFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  entryTimestamp: {
    color: Colors.textTertiary,
    fontSize: 10,
    fontFamily: 'monospace',
  },
});
