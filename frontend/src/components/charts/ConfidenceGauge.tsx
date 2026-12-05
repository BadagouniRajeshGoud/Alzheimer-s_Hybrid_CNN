import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';
import { usePrediction } from '@/contexts/PredictionContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target } from 'lucide-react';

const ConfidenceGauge = () => {
  const { prediction } = usePrediction();

  const data = useMemo(() => {
    if (!prediction) return [];
    const confidence = Math.round(prediction.confidence * 100);
    return [
      {
        name: 'Confidence',
        value: confidence,
        fill: confidence >= 80 ? 'hsl(var(--success))' : confidence >= 60 ? 'hsl(var(--warning))' : 'hsl(var(--destructive))',
      },
    ];
  }, [prediction]);

  if (!prediction) return null;

  const confidencePercent = Math.round(prediction.confidence * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <Card className="glass-card h-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-display flex items-center gap-2">
            <Target className="h-5 w-5" />
            Model Confidence
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72 relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="60%"
                outerRadius="90%"
                barSize={20}
                data={data}
                startAngle={180}
                endAngle={0}
              >
                <PolarAngleAxis
                  type="number"
                  domain={[0, 100]}
                  angleAxisId={0}
                  tick={false}
                />
                <RadialBar
                  background={{ fill: 'hsl(var(--muted))' }}
                  dataKey="value"
                  cornerRadius={10}
                  angleAxisId={0}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="text-5xl font-display font-bold text-primary"
              >
                {confidencePercent}%
              </motion.span>
              <span className="text-sm text-muted-foreground mt-1">Confidence Score</span>
            </div>
          </div>
          <div className="flex justify-between px-4 -mt-4">
            <span className="text-xs text-muted-foreground">0%</span>
            <span className="text-xs text-muted-foreground">50%</span>
            <span className="text-xs text-muted-foreground">100%</span>
          </div>
          <p className="text-sm text-muted-foreground text-center mt-4">
            {confidencePercent >= 80
              ? 'High confidence prediction'
              : confidencePercent >= 60
              ? 'Moderate confidence - consider additional testing'
              : 'Low confidence - requires further evaluation'}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ConfidenceGauge;
