import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface PredictionResult {
  predicted_class: string;
  confidence: number;
  class_probabilities: {
    "No Impairment": number;
    "Very Mild Impairment": number;
    "Mild Impairment": number;
    "Moderate Impairment": number;
  };
}

interface PredictionContextType {
  prediction: PredictionResult | null;
  setPrediction: (result: PredictionResult | null) => void;
  uploadedImage: string | null;
  setUploadedImage: (image: string | null) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
}

const PredictionContext = createContext<PredictionContextType | undefined>(undefined);

export const PredictionProvider = ({ children }: { children: ReactNode }) => {
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <PredictionContext.Provider
      value={{
        prediction,
        setPrediction,
        uploadedImage,
        setUploadedImage,
        isLoading,
        setIsLoading,
        error,
        setError,
      }}
    >
      {children}
    </PredictionContext.Provider>
  );
};

export const usePrediction = () => {
  const context = useContext(PredictionContext);
  if (context === undefined) {
    throw new Error('usePrediction must be used within a PredictionProvider');
  }
  return context;
};
