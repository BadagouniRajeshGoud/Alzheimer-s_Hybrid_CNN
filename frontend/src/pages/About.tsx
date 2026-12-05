import { motion } from 'framer-motion';
import {
  Brain,
  Database,
  Users,
  FileText,
  AlertTriangle,
  CheckCircle,
  Cpu,
  Activity,
  GraduationCap,
  Stethoscope,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/Navbar';

const About = () => {
  const features = [
    {
      icon: Brain,
      title: 'CNN Feature Extraction',
      description:
        'Convolutional Neural Networks automatically learn hierarchical features from MRI brain scans, detecting subtle patterns associated with cognitive decline.',
    },
    {
      icon: Cpu,
      title: 'SVM Classification',
      description:
        'Support Vector Machines provide robust classification of extracted features into four impairment categories with optimal decision boundaries.',
    },
    {
      icon: Activity,
      title: 'Real-time Analysis',
      description:
        'Instant prediction results with confidence scores and detailed probability distributions for informed clinical decision support.',
    },
    {
      icon: Database,
      title: 'Validated Dataset',
      description:
        'Trained on curated MRI datasets with expert-labeled cognitive impairment classifications for reliable performance.',
    },
  ];

  const targetUsers = [
    { icon: GraduationCap, label: 'Researchers', desc: 'Academic research and model development' },
    { icon: Stethoscope, label: 'Clinicians', desc: 'Clinical decision support tool' },
    { icon: Users, label: 'Students', desc: 'Educational demonstrations' },
  ];

  const classifications = [
    { label: 'No Impairment', color: 'bg-success', description: 'Normal cognitive function' },
    { label: 'Very Mild Impairment', color: 'bg-blue-500', description: 'Earliest detectable changes' },
    { label: 'Mild Impairment', color: 'bg-mild', description: 'Noticeable cognitive decline' },
    { label: 'Moderate Impairment', color: 'bg-severe', description: 'Significant functional impact' },
  ];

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
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <FileText className="h-4 w-4" />
              <span className="text-sm font-medium">Research Project</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              About AlzDetect
            </h1>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              An AI-powered Alzheimer's Disease detection system using hybrid CNN + SVM architecture
              for MRI-based cognitive impairment classification
            </p>
          </div>

          {/* Project Overview */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="font-display">Project Overview</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-muted-foreground leading-relaxed">
                  AlzDetect is an innovative machine learning system designed to assist in the early
                  detection of Alzheimer's disease through automated analysis of brain MRI scans.
                  Leveraging a hybrid architecture that combines the powerful feature extraction
                  capabilities of Convolutional Neural Networks (CNN) with the robust classification
                  performance of Support Vector Machines (SVM), our system provides accurate
                  multi-class classification of cognitive impairment levels.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  The system is designed as a clinical decision support tool, providing healthcare
                  professionals and researchers with quantitative analysis to complement traditional
                  diagnostic methods. Early detection of cognitive decline enables timely intervention
                  and better patient outcomes.
                </p>
              </CardContent>
            </Card>
          </motion.section>

          {/* Technical Architecture */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">
              Technical Architecture
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Card className="glass-card h-full">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <feature.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{feature.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Classification Categories */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">
              Classification Categories
            </h2>
            <Card className="glass-card">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {classifications.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
                    >
                      <div className={`w-3 h-3 rounded-full ${item.color}`} />
                      <div>
                        <p className="font-medium text-foreground">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Target Users */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">Target Users</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {targetUsers.map((user, index) => (
                <motion.div
                  key={user.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Card className="glass-card text-center">
                    <CardContent className="pt-6">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                        <user.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground">{user.label}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{user.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Disclaimer */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="glass-card border-warning/30 bg-warning/5">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="h-8 w-8 text-warning flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold text-foreground text-lg mb-2">
                      Important Medical Disclaimer
                    </h3>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p>
                        <strong className="text-foreground">Research Tool Only:</strong> This system
                        is developed for research and educational purposes. It is NOT a certified
                        medical device and should not be used as a substitute for professional
                        medical diagnosis.
                      </p>
                      <p>
                        <strong className="text-foreground">Not FDA Approved:</strong> This AI
                        detection system has not been evaluated or approved by the FDA or any other
                        regulatory body for clinical diagnostic use.
                      </p>
                      <p>
                        <strong className="text-foreground">Consult Healthcare Professionals:</strong>{' '}
                        Always seek the advice of qualified neurologists, geriatricians, or other
                        healthcare providers for proper diagnosis and treatment of cognitive disorders.
                      </p>
                      <p>
                        <strong className="text-foreground">Limitations:</strong> AI predictions are
                        based on learned patterns and may not account for all clinical factors. False
                        positives and negatives can occur. Use results as one data point among many in
                        clinical assessment.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Footer */}
          <div className="text-center mt-12 text-sm text-muted-foreground">
            <p>© 2024 AlzDetect Research Project. For academic and research use only.</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default About;
