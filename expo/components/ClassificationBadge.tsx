import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '@/constants/colors';
import { Classification } from '@/constants/types';

interface ClassificationBadgeProps {
  classification: Classification;
}

function getBadgeStyle(classification: Classification): { bg: string; text: string } {
  switch (classification) {
    case 'PAPER TRADE':
      return { bg: Colors.cyanDim, text: Colors.cyan };
    case 'WATCHLIST':
      return { bg: Colors.amberDim, text: Colors.amber };
    case 'NO-TRADE':
      return { bg: Colors.coralDim, text: Colors.coral };
    case 'REVIEW':
      return { bg: Colors.purpleDim, text: Colors.purple };
  }
}

export default React.memo(function ClassificationBadge({ classification }: ClassificationBadgeProps) {
  const badgeStyle = getBadgeStyle(classification);

  return (
    <View style={[styles.badge, { backgroundColor: badgeStyle.bg }]}>
      <Text style={[styles.text, { color: badgeStyle.text }]}>{classification}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 9,
    fontWeight: '700' as const,
    letterSpacing: 0.8,
    fontFamily: 'monospace',
  },
});
