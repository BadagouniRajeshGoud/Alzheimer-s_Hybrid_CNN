import { motion } from 'framer-motion';
import { Brain, Sparkles, Shield } from 'lucide-react';
import Navbar from '@/components/Navbar';
import MriUploader from '@/components/MriUploader';
import PredictionResult from '@/components/PredictionResult';
import { usePrediction } from '@/contexts/PredictionContext';

const Index = () => {
  const { prediction } = usePrediction();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4"
            >
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">AI-Powered Detection</span>
            </motion.div>
            
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight"
            >
              Alzheimer's Disease
              <br />
              <span className="text-primary">Detection System</span>
            </motion.h1>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground mt-4 max-w-xl mx-auto"
            >
              Upload an MRI brain scan to analyze cognitive impairment using our 
              CNN + SVM hybrid machine learning model
            </motion.p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Upload Section */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="rounded-2xl border border-border bg-card/50 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Brain className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-display font-semibold text-foreground">
                      MRI Scan Upload
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Supported formats: JPG, PNG
                    </p>
                  </div>
                </div>
                
                <MriUploader />
              </div>
            </motion.div>

            {/* Right: Results Section */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {prediction ? (
                <PredictionResult />
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-8 rounded-2xl border border-dashed border-border bg-muted/20">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                    <Brain className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground text-center">
                    Awaiting Analysis
                  </h3>
                  <p className="text-sm text-muted-foreground text-center mt-2 max-w-xs">
                    Upload an MRI scan and click "Predict" to see the AI analysis results here
                  </p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Info Cards */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10"
          >
            {[
              {
                icon: Brain,
                title: 'CNN + SVM Hybrid',
                description: 'Advanced deep learning combined with classical ML for robust predictions',
              },
              {
                icon: Sparkles,
                title: '4-Class Detection',
                description: 'Classifies into No, Very Mild, Mild, and Moderate Impairment',
              },
              {
                icon: Shield,
                title: 'Research Tool',
                description: 'Designed for educational and research purposes only',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="p-4 rounded-xl border border-border bg-card/30 hover:bg-card/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default Index;
