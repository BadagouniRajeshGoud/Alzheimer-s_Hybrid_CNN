import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Activity, Stethoscope, FileDown } from 'lucide-react';
import { usePrediction } from '@/contexts/PredictionContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { generatePdfReport } from '@/utils/generatePdfReport';

const getClassColor = (className: string) => {
  switch (className) {
    case 'No Impairment':
      return 'text-success';
    case 'Very Mild Impairment':
      return 'text-chart-veryMild';
    case 'Mild Impairment':
      return 'text-mild';
    case 'Moderate Impairment':
      return 'text-severe';
    default:
      return 'text-foreground';
  }
};

const getClassBg = (className: string) => {
  switch (className) {
    case 'No Impairment':
      return 'bg-success/10 border-success/30';
    case 'Very Mild Impairment':
      return 'bg-blue-500/10 border-blue-500/30';
    case 'Mild Impairment':
      return 'bg-mild/10 border-mild/30';
    case 'Moderate Impairment':
      return 'bg-severe/10 border-severe/30';
    default:
      return 'bg-muted';
  }
};

const PredictionResult = () => {
  const { prediction, uploadedImage } = usePrediction();

  if (!prediction) return null;

  const isHealthy = prediction.predicted_class === 'No Impairment';
  const confidencePercent = Math.round(prediction.confidence * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Main Result Card */}
      <Card className={`glass-card ${getClassBg(prediction.predicted_class)}`}>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Activity className="h-5 w-5" />
              Prediction Result
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => generatePdfReport(prediction, uploadedImage)}
              className="gap-2"
            >
              <FileDown className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Detected Condition</p>
              <p className={`text-2xl font-display font-bold ${getClassColor(prediction.predicted_class)}`}>
                {prediction.predicted_class}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Confidence</p>
              <p className="text-3xl font-display font-bold text-primary">
                {confidencePercent}%
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Model Confidence</span>
              <span className="font-medium">{confidencePercent}%</span>
            </div>
            <Progress value={confidencePercent} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Warning Banner */}
      {!isHealthy && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-4 p-4 rounded-xl bg-warning/10 border border-warning/30"
        >
          <AlertTriangle className="h-6 w-6 text-warning flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-warning">Potential Impairment Detected</p>
            <p className="text-sm text-muted-foreground mt-1">
              The AI model has detected signs of <strong>{prediction.predicted_class.toLowerCase()}</strong>. 
              Please consult a qualified neurologist or medical professional for a comprehensive evaluation.
            </p>
          </div>
        </motion.div>
      )}

      {isHealthy && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-4 p-4 rounded-xl bg-success/10 border border-success/30"
        >
          <CheckCircle className="h-6 w-6 text-success flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-success">No Impairment Detected</p>
            <p className="text-sm text-muted-foreground mt-1">
              The MRI scan shows no signs of cognitive impairment. Regular check-ups are still recommended.
            </p>
          </div>
        </motion.div>
      )}

      {/* Probability Breakdown */}
      <Card className="glass-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Class Probabilities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Object.entries(prediction.class_probabilities).map(([className, prob], index) => {
              const percent = Math.round(prob * 100);
              const isActive = className === prediction.predicted_class;
              return (
                <motion.div
                  key={className}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className={`p-3 rounded-lg transition-colors ${
                    isActive ? getClassBg(className) : 'bg-muted/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-medium ${isActive ? getClassColor(className) : 'text-foreground'}`}>
                      {className}
                    </span>
                    <span className={`font-bold ${isActive ? getClassColor(className) : 'text-muted-foreground'}`}>
                      {percent}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.8, delay: 0.2 + 0.1 * index }}
                      className={`h-full rounded-full ${
                        className === 'No Impairment'
                          ? 'bg-success'
                          : className === 'Very Mild Impairment'
                          ? 'bg-blue-500'
                          : className === 'Mild Impairment'
                          ? 'bg-mild'
                          : 'bg-severe'
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Medical Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border"
      >
        <Stethoscope className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-foreground">Medical Disclaimer</p>
          <p className="text-xs text-muted-foreground mt-1">
            This is an AI-assisted diagnostic tool for research and educational purposes only. 
            The predictions made by this system should not be considered as medical advice. 
            Always consult a qualified healthcare professional for accurate diagnosis and treatment.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PredictionResult;
