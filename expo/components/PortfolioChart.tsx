import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Polyline, Defs, LinearGradient, Stop, Polygon, Circle, Line } from 'react-native-svg';
import Colors from '@/constants/colors';
import { PortfolioGrowthPoint } from '@/constants/types';

interface PortfolioChartProps {
  data: PortfolioGrowthPoint[];
  width: number;
  height: number;
}

export default React.memo(function PortfolioChart({ data, width, height }: PortfolioChartProps) {
  const padding = { top: 12, bottom: 28, left: 0, right: 0 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const { points, fillPoints, lastPoint, labels } = useMemo(() => {
    if (data.length < 2) return { points: '', fillPoints: '', lastPoint: { x: 0, y: 0 }, labels: [] as { x: number; label: string }[] };

    const values = data.map(d => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    const bufferMin = min - range * 0.05;
    const bufferMax = max + range * 0.05;
    const bufferedRange = bufferMax - bufferMin;

    const stepX = chartW / (data.length - 1);

    const pts = data.map((d, i) => ({
      x: padding.left + i * stepX,
      y: padding.top + chartH - ((d.value - bufferMin) / bufferedRange) * chartH,
    }));

    const polyPoints = pts.map(p => `${p.x},${p.y}`).join(' ');
    const fillPts = `${pts[0].x},${padding.top + chartH} ${polyPoints} ${pts[pts.length - 1].x},${padding.top + chartH}`;

    const labelIndices = [0, Math.floor(data.length / 3), Math.floor((2 * data.length) / 3), data.length - 1];
    const lbls = labelIndices.map(i => ({
      x: padding.left + i * stepX,
      label: data[i].day,
    }));

    return {
      points: polyPoints,
      fillPoints: fillPts,
      lastPoint: pts[pts.length - 1],
      labels: lbls,
    };
  }, [data, chartW, chartH, padding.left, padding.top]);

  const growth = data.length >= 2 ? data[data.length - 1].value - data[0].value : 0;
  const growthPct = data.length >= 2 ? ((growth / data[0].value) * 100).toFixed(1) : '0';
  const isPositive = growth >= 0;
  const lineColor = isPositive ? Colors.green : Colors.coral;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>PORTFOLIO GROWTH</Text>
        <View style={styles.headerRight}>
          <Text style={[styles.growthValue, { color: lineColor }]}>
            {isPositive ? '+' : ''}{growthPct}%
          </Text>
          <Text style={styles.headerPeriod}>30D</Text>
        </View>
      </View>
      <View style={styles.chartArea}>
        <Svg width={width} height={height}>
          <Defs>
            <LinearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={lineColor} stopOpacity="0.2" />
              <Stop offset="0.7" stopColor={lineColor} stopOpacity="0.05" />
              <Stop offset="1" stopColor={lineColor} stopOpacity="0" />
            </LinearGradient>
          </Defs>

          {[0.25, 0.5, 0.75].map((frac) => {
            const y = padding.top + chartH * (1 - frac);
            return (
              <Line
                key={frac}
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="1"
              />
            );
          })}

          <Polygon points={fillPoints} fill="url(#chartFill)" />
          <Polyline
            points={points}
            fill="none"
            stroke={lineColor}
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <Circle
            cx={lastPoint.x}
            cy={lastPoint.y}
            r="4"
            fill={lineColor}
          />
          <Circle
            cx={lastPoint.x}
            cy={lastPoint.y}
            r="7"
            fill={lineColor}
            opacity={0.2}
          />
        </Svg>
        <View style={[styles.labelRow, { width }]}>
          {labels.map((l, i) => (
            <Text
              key={i}
              style={[
                styles.axisLabel,
                { left: l.x, transform: [{ translateX: -16 }] },
              ]}
            >
              {l.label}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 14,
    paddingBottom: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerLabel: {
    color: Colors.textTertiary,
    fontSize: 10,
    fontWeight: '700' as const,
    letterSpacing: 1.2,
    fontFamily: 'monospace',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  growthValue: {
    fontSize: 13,
    fontWeight: '700' as const,
    fontFamily: 'monospace',
  },
  headerPeriod: {
    color: Colors.textTertiary,
    fontSize: 10,
    fontWeight: '600' as const,
    fontFamily: 'monospace',
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 3,
    overflow: 'hidden',
  },
  chartArea: {
    position: 'relative',
  },
  labelRow: {
    position: 'relative',
    height: 16,
  },
  axisLabel: {
    position: 'absolute',
    color: Colors.textTertiary,
    fontSize: 9,
    fontFamily: 'monospace',
    width: 36,
    textAlign: 'center',
  },
});
