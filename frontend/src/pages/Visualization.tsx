import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AlertTriangle, Brain, BarChart3, FileDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePrediction } from '@/contexts/PredictionContext';
import Navbar from '@/components/Navbar';
import ProbabilityBarChart from '@/components/charts/ProbabilityBarChart';
import ProbabilityPieChart from '@/components/charts/ProbabilityPieChart';
import ConfidenceGauge from '@/components/charts/ConfidenceGauge';
import PredictionSummary from '@/components/charts/PredictionSummary';
import { generatePdfReport } from '@/utils/generatePdfReport';

const Visualization = () => {
  const { prediction, uploadedImage } = usePrediction();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm font-medium">Analytics Dashboard</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Prediction Visualization
            </h1>
            <p className="text-muted-foreground mt-2">
              Comprehensive analysis of your MRI prediction results
            </p>
          </div>

          {!prediction ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto text-center py-16"
            >
              <div className="w-20 h-20 rounded-full bg-warning/10 flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="h-10 w-10 text-warning" />
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-3">
                No Prediction Data
              </h2>
              <p className="text-muted-foreground mb-6">
                Upload an MRI scan and run a prediction first to see detailed analytics and visualizations.
              </p>
              <Link to="/">
                <Button size="lg" className="gap-2">
                  <Brain className="h-5 w-5" />
                  Go to Prediction
                </Button>
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {/* Summary Card - Full Width */}
              <PredictionSummary />

              {/* Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ProbabilityBarChart />
                <ProbabilityPieChart />
              </div>

              {/* Confidence Gauge - Centered */}
              <div className="max-w-lg mx-auto">
                <ConfidenceGauge />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
                <Link to="/">
                  <Button variant="outline" size="lg" className="gap-2">
                    <Brain className="h-5 w-5" />
                    New Prediction
                  </Button>
                </Link>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => generatePdfReport(prediction, uploadedImage)}
                  className="gap-2"
                >
                  <FileDown className="h-5 w-5" />
                  Export PDF Report
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Visualization;
