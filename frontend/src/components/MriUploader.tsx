import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Image, X, Brain, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePrediction } from '@/contexts/PredictionContext';

const API_URL = 'http://127.0.0.1:8000';

const MriUploader = () => {
  const {
    prediction,
    setPrediction,
    uploadedImage,
    setUploadedImage,
    isLoading,
    setIsLoading,
    error,
    setError,
  } = usePrediction();

  const [isDragOver, setIsDragOver] = useState(false);

  const handleFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith('image/')) {
        setError('Please upload a valid image file (JPG/PNG)');
        return;
      }

      setError(null);
      setPrediction(null);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    },
    [setUploadedImage, setError, setPrediction]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handlePredict = async () => {
    if (!uploadedImage) return;

    setIsLoading(true);
    setError(null);

    try {
      // Convert base64 to blob
      const response = await fetch(uploadedImage);
      const blob = await response.blob();

      const formData = new FormData();
      formData.append('file', blob, 'mri_scan.jpg');

      const result = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        body: formData,
      });

      if (!result.ok) {
        throw new Error(`Server error: ${result.status}`);
      }

      const data = await result.json();
      setPrediction(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? `Connection failed: ${err.message}. Ensure FastAPI server is running at ${API_URL}`
          : 'Failed to connect to prediction server'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const clearImage = () => {
    setUploadedImage(null);
    setPrediction(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {!uploadedImage ? (
          <motion.div
            key="uploader"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer ${
              isDragOver
                ? 'border-primary bg-primary/5 scale-[1.02]'
                : 'border-border hover:border-primary/50 hover:bg-muted/30'
            }`}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <motion.div
              animate={{ y: isDragOver ? -5 : 0 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="p-4 rounded-full bg-primary/10">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">
                  Drop your MRI scan here
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  or click to browse (JPG, PNG)
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative"
          >
            <div className="relative rounded-xl overflow-hidden bg-muted aspect-square max-w-md mx-auto">
              <img
                src={uploadedImage}
                alt="MRI Scan"
                className="w-full h-full object-contain"
              />
              <Button
                variant="destructive"
                size="icon"
                onClick={clearImage}
                className="absolute top-3 right-3 rounded-full"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex flex-col items-center gap-4 mt-6">
              <Button
                onClick={handlePredict}
                disabled={isLoading}
                size="lg"
                className="min-w-48 font-semibold"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="mr-2"
                  >
                    <Brain className="h-5 w-5" />
                  </motion.div>
                ) : (
                  <Brain className="h-5 w-5 mr-2" />
                )}
                {isLoading ? 'Analyzing...' : 'Predict'}
              </Button>

              {isLoading && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-muted-foreground"
                >
                  Processing MRI scan with CNN + SVM model...
                </motion.p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-start gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/30"
          >
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-destructive">Connection Error</p>
              <p className="text-sm text-muted-foreground mt-1">{error}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MriUploader;
