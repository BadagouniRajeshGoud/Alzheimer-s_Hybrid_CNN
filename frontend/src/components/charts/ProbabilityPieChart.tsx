import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import { usePrediction } from '@/contexts/PredictionContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const COLORS = {
  'No Impairment': 'hsl(145, 63%, 42%)',
  'Very Mild Impairment': 'hsl(200, 70%, 50%)',
  'Mild Impairment': 'hsl(38, 92%, 50%)',
  'Moderate Impairment': 'hsl(0, 72%, 51%)',
};

const DARK_COLORS = {
  'No Impairment': 'hsl(145, 55%, 50%)',
  'Very Mild Impairment': 'hsl(200, 65%, 55%)',
  'Mild Impairment': 'hsl(38, 85%, 55%)',
  'Moderate Impairment': 'hsl(0, 65%, 55%)',
};

const ProbabilityPieChart = () => {
  const { prediction } = usePrediction();

  const data = useMemo(() => {
    if (!prediction) return [];
    return Object.entries(prediction.class_probabilities)
      .map(([name, value]) => ({
        name: name.replace(' Impairment', ''),
        fullName: name,
        value: Math.round(value * 100),
      }))
      .filter((item) => item.value > 0);
  }, [prediction]);

  const isDark = document.documentElement.classList.contains('dark');
  const colors = isDark ? DARK_COLORS : COLORS;

  if (!prediction) return null;

  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: any) => {
    if (percent < 0.05) return null;
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={14}
        fontWeight={600}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card className="glass-card h-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-display">Class Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomLabel}
                  outerRadius={100}
                  innerRadius={40}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {data.map((entry) => (
                    <Cell
                      key={entry.fullName}
                      fill={colors[entry.fullName as keyof typeof colors]}
                      stroke="hsl(var(--background))"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                  formatter={(value: number) => [`${value}%`, 'Probability']}
                  labelFormatter={(label) => data.find(d => d.name === label)?.fullName}
                />
                <Legend
                  formatter={(value) => (
                    <span style={{ color: 'hsl(var(--foreground))' }}>{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProbabilityPieChart;
