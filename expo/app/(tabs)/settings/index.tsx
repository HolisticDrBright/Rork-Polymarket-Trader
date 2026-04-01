import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { Bell, Shield, Cpu, Database, RefreshCw, Info, ChevronRight } from 'lucide-react-native';
import Colors from '@/constants/colors';

interface SettingRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  hasToggle?: boolean;
  toggleValue?: boolean;
  onPress?: () => void;
}

function SettingRow({ icon, label, value, hasToggle, toggleValue }: SettingRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.rowLeft}>
        {icon}
        <Text style={styles.rowLabel}>{label}</Text>
      </View>
      {hasToggle ? (
        <Switch
          value={toggleValue}
          trackColor={{ false: Colors.surfaceBorder, true: Colors.cyanDim }}
          thumbColor={toggleValue ? Colors.cyan : Colors.textTertiary}
        />
      ) : (
        <View style={styles.rowRight}>
          {value && <Text style={styles.rowValue}>{value}</Text>}
          <ChevronRight color={Colors.textTertiary} size={16} />
        </View>
      )}
    </View>
  );
}

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionLabel}>AGENT CONFIGURATION</Text>
      <View style={styles.card}>
        <SettingRow
          icon={<Cpu color={Colors.cyan} size={18} />}
          label="Agent Ensemble Size"
          value="5 agents"
        />
        <View style={styles.separator} />
        <SettingRow
          icon={<RefreshCw color={Colors.amber} size={18} />}
          label="Scan Interval"
          value="15 min"
        />
        <View style={styles.separator} />
        <SettingRow
          icon={<Database color={Colors.purple} size={18} />}
          label="Data Sources"
          value="12 active"
        />
      </View>

      <Text style={styles.sectionLabel}>NOTIFICATIONS</Text>
      <View style={styles.card}>
        <SettingRow
          icon={<Bell color={Colors.cyan} size={18} />}
          label="Signal Alerts"
          hasToggle
          toggleValue={true}
        />
        <View style={styles.separator} />
        <SettingRow
          icon={<Bell color={Colors.amber} size={18} />}
          label="Regime Changes"
          hasToggle
          toggleValue={true}
        />
        <View style={styles.separator} />
        <SettingRow
          icon={<Bell color={Colors.coral} size={18} />}
          label="Risk Warnings"
          hasToggle
          toggleValue={false}
        />
      </View>

      <Text style={styles.sectionLabel}>RISK MANAGEMENT</Text>
      <View style={styles.card}>
        <SettingRow
          icon={<Shield color={Colors.coral} size={18} />}
          label="Max Position Size"
          value="5%"
        />
        <View style={styles.separator} />
        <SettingRow
          icon={<Shield color={Colors.amber} size={18} />}
          label="Min Opportunity Score"
          value="40"
        />
      </View>

      <Text style={styles.sectionLabel}>ABOUT</Text>
      <View style={styles.card}>
        <SettingRow
          icon={<Info color={Colors.textSecondary} size={18} />}
          label="Version"
          value="1.0.0-beta"
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>MetaPoly — Prediction Market Intelligence</Text>
        <Text style={styles.footerSub}>Research mode only. No real money at risk.</Text>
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
  sectionLabel: {
    color: Colors.textTertiary,
    fontSize: 11,
    fontWeight: '700' as const,
    letterSpacing: 1.5,
    fontFamily: 'monospace',
    marginBottom: 8,
    marginTop: 16,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rowLabel: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '500' as const,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rowValue: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontFamily: 'monospace',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.surfaceBorder,
    marginLeft: 42,
  },
  footer: {
    alignItems: 'center',
    marginTop: 28,
    gap: 4,
  },
  footerText: {
    color: Colors.textTertiary,
    fontSize: 12,
    fontWeight: '600' as const,
  },
  footerSub: {
    color: Colors.textTertiary,
    fontSize: 10,
    fontFamily: 'monospace',
  },
});
