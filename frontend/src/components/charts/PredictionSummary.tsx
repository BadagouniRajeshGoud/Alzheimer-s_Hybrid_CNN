import { motion } from 'framer-motion';
import { Brain, Activity, AlertCircle, CheckCircle } from 'lucide-react';
import { usePrediction } from '@/contexts/PredictionContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const getStatusIcon = (className: string) => {
  switch (className) {
    case 'No Impairment':
      return <CheckCircle className="h-8 w-8 text-success" />;
    case 'Very Mild Impairment':
      return <Activity className="h-8 w-8 text-blue-500" />;
    case 'Mild Impairment':
      return <AlertCircle className="h-8 w-8 text-mild" />;
    case 'Moderate Impairment':
      return <AlertCircle className="h-8 w-8 text-severe" />;
    default:
      return <Brain className="h-8 w-8 text-primary" />;
  }
};

const getStatusColor = (className: string) => {
  switch (className) {
    case 'No Impairment':
      return 'border-success/30 bg-success/5';
    case 'Very Mild Impairment':
      return 'border-blue-500/30 bg-blue-500/5';
    case 'Mild Impairment':
      return 'border-mild/30 bg-mild/5';
    case 'Moderate Impairment':
      return 'border-severe/30 bg-severe/5';
    default:
      return 'border-border bg-muted/20';
  }
};

const PredictionSummary = () => {
  const { prediction, uploadedImage } = usePrediction();

  if (!prediction) return null;

  const confidencePercent = Math.round(prediction.confidence * 100);
  const dominantClass = Object.entries(prediction.class_probabilities).reduce(
    (max, [key, val]) => (val > max.value ? { key, value: val } : max),
    { key: '', value: 0 }
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <Card className={`glass-card h-full ${getStatusColor(prediction.predicted_class)}`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-display">Analysis Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-6">
            {uploadedImage && (
              <div className="hidden sm:block flex-shrink-0">
                <div className="w-24 h-24 rounded-lg overflow-hidden border border-border">
                  <img
                    src={uploadedImage}
                    alt="Analyzed MRI"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                {getStatusIcon(prediction.predicted_class)}
                <div>
                  <p className="text-sm text-muted-foreground">Primary Diagnosis</p>
                  <p className="text-xl font-display font-bold text-foreground">
                    {prediction.predicted_class}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-muted/30">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Confidence
                  </p>
                  <p className="text-2xl font-display font-bold text-primary mt-1">
                    {confidencePercent}%
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Top Probability
                  </p>
                  <p className="text-2xl font-display font-bold text-foreground mt-1">
                    {Math.round(dominantClass.value * 100)}%
                  </p>
                </div>
              </div>

              <div className="text-sm text-muted-foreground">
                <p>
                  The CNN + SVM hybrid model analyzed the MRI scan and determined the most
                  likely classification based on learned patterns from the training dataset.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PredictionSummary;
