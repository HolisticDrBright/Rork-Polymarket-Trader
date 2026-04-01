import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Polyline, Defs, LinearGradient, Stop, Rect } from 'react-native-svg';

interface SparklineProps {
  data: { value: number }[];
  width?: number;
  height?: number;
  color?: string;
}

export default React.memo(function Sparkline({ data, width = 80, height = 32, color = '#00E5FF' }: SparklineProps) {
  const points = useMemo(() => {
    if (data.length < 2) return '';
    const min = Math.min(...data.map(d => d.value));
    const max = Math.max(...data.map(d => d.value));
    const range = max - min || 1;
    const stepX = width / (data.length - 1);
    return data
      .map((d, i) => `${i * stepX},${height - ((d.value - min) / range) * (height - 4) - 2}`)
      .join(' ');
  }, [data, width, height]);

  return (
    <View style={[styles.container, { width, height }]}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={color} stopOpacity="0.15" />
            <Stop offset="1" stopColor={color} stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width={width} height={height} fill="url(#glow)" rx="4" />
        <Polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});
