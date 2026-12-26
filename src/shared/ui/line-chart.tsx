import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';

import { axisMarks } from '@/shared/lib/chart-scale';
import { formatNumber } from '@/shared/lib/format';
import { space } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

import { AppText } from './app-text';

const HEIGHT = 140;
/** Space for the largest point, which would be cut at the edges. */
const EDGE = 7;
/** Width of the column with the marks of the axis. */
const MARKS = 44;
/** With more points than this, only the last one has a mark. */
const MANY = 12;

interface Props {
  /** At least two, in order of time. */
  points: { time: number; value: number }[];
  /** First and last date, under the chart. */
  start: string;
  end: string;
  /** What the chart says, for the screen reader. */
  accessibilityLabel: string;
}

/** Values in time. The distance between two points is the time between them. */
export function LineChart({ points, start, end, accessibilityLabel }: Props) {
  const { colors } = useTheme();
  const [width, setWidth] = useState(0);
  const marks = axisMarks(points.map(({ value }) => value));
  const [low, high] = [marks[0], marks.at(-1)!];
  const [from, to] = [points[0].time, points.at(-1)!.time];

  const x = (time: number) => EDGE + ((time - from) / (to - from || 1)) * (width - 2 * EDGE);
  const y = (value: number) => EDGE + ((high - value) / (high - low)) * (HEIGHT - 2 * EDGE);
  const line = points.map(({ time, value }) => `${x(time)},${y(value)}`).join(' L');

  return (
    <View accessible accessibilityRole="image" accessibilityLabel={accessibilityLabel}>
      <View style={styles.row}>
        <View
          onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
          style={styles.drawing}
        >
          {width > 0 && (
            <Svg width={width} height={HEIGHT}>
              {marks.map((mark) => (
                <Line
                  key={mark}
                  x1={0}
                  x2={width}
                  y1={y(mark)}
                  y2={y(mark)}
                  stroke={colors.track}
                  strokeWidth={StyleSheet.hairlineWidth}
                />
              ))}
              <Path
                d={`M${line} L${x(to)},${y(low)} L${x(from)},${y(low)} Z`}
                fill={colors.accentInk}
                fillOpacity={0.12}
              />
              <Path
                d={`M${line}`}
                fill="none"
                stroke={colors.accentInk}
                strokeLinejoin="round"
                strokeWidth={2}
              />
              {points.map(({ time, value }, index) => {
                const last = index === points.length - 1;
                if (!last && points.length > MANY) return null;
                return (
                  <Circle
                    key={index}
                    cx={x(time)}
                    cy={y(value)}
                    r={last ? 6 : 4}
                    fill={colors.accentInk}
                    stroke={colors.surface}
                    strokeWidth={2}
                  />
                );
              })}
            </Svg>
          )}
        </View>
        <View style={styles.marks}>
          {marks.map((mark) => (
            <AppText
              key={mark}
              variant="caption"
              color="inkMuted"
              maxFontSizeMultiplier={1.3}
              style={[styles.mark, { top: y(mark) - 10 }]}
            >
              {formatNumber(mark)}
            </AppText>
          ))}
        </View>
      </View>
      <View style={styles.dates}>
        <AppText variant="caption" color="inkMuted">
          {start}
        </AppText>
        <AppText variant="caption" color="inkMuted">
          {end}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.s },
  drawing: { flex: 1, height: HEIGHT },
  marks: { width: MARKS },
  mark: { position: 'absolute', right: 0 },
  dates: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: MARKS + space.s,
    paddingTop: space.xs,
  },
});
