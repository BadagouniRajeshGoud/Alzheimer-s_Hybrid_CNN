import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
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

const ProbabilityBarChart = () => {
  const { prediction } = usePrediction();

  const data = useMemo(() => {
    if (!prediction) return [];
    return Object.entries(prediction.class_probabilities).map(([name, value]) => ({
      name: name.replace(' Impairment', ''),
      fullName: name,
      value: Math.round(value * 100),
    }));
  }, [prediction]);

  const isDark = document.documentElement.classList.contains('dark');
  const colors = isDark ? DARK_COLORS : COLORS;

  if (!prediction) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <Card className="glass-card h-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-display">Probability Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                  opacity={0.5}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  tickLine={{ stroke: 'hsl(var(--border))' }}
                  axisLine={{ stroke: 'hsl(var(--border))' }}
                />
                <YAxis
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  tickLine={{ stroke: 'hsl(var(--border))' }}
                  axisLine={{ stroke: 'hsl(var(--border))' }}
                  unit="%"
                  domain={[0, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600 }}
                  formatter={(value: number) => [`${value}%`, 'Probability']}
                  labelFormatter={(label) => data.find(d => d.name === label)?.fullName}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={60}>
                  {data.map((entry) => (
                    <Cell
                      key={entry.fullName}
                      fill={colors[entry.fullName as keyof typeof colors]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProbabilityBarChart;
