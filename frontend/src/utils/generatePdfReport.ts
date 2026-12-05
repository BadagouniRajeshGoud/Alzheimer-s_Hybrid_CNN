import jsPDF from 'jspdf';
import { PredictionResult } from '@/contexts/PredictionContext';

export const generatePdfReport = (prediction: PredictionResult, uploadedImage?: string | null) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPos = 20;

  // Helper function to add centered text
  const addCenteredText = (text: string, y: number, fontSize: number = 12, fontStyle: 'normal' | 'bold' = 'normal') => {
    doc.setFontSize(fontSize);
    doc.setFont('helvetica', fontStyle);
    const textWidth = doc.getTextWidth(text);
    doc.text(text, (pageWidth - textWidth) / 2, y);
  };

  // Header
  doc.setFillColor(37, 99, 235); // Primary blue
  doc.rect(0, 0, pageWidth, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  addCenteredText('ALZHEIMER\'S DISEASE DETECTION SYSTEM', 18, 16, 'bold');
  addCenteredText('AI-Assisted MRI Analysis Report', 30, 11, 'normal');

  yPos = 55;
  doc.setTextColor(0, 0, 0);

  // Report Info Section
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text(`Report Generated: ${new Date().toLocaleString()}`, margin, yPos);
  doc.text(`Report ID: ${Date.now().toString(36).toUpperCase()}`, pageWidth - margin - 50, yPos);
  
  yPos += 15;

  // Divider
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  yPos += 15;

  // Prediction Result Section
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('DIAGNOSIS SUMMARY', margin, yPos);
  yPos += 12;

  // Result box
  const resultBoxHeight = 35;
  const isHealthy = prediction.predicted_class === 'No Impairment';
  
  if (isHealthy) {
    doc.setFillColor(220, 252, 231); // Green background
    doc.setDrawColor(34, 197, 94);
  } else if (prediction.predicted_class === 'Very Mild Impairment') {
    doc.setFillColor(219, 234, 254); // Blue background
    doc.setDrawColor(59, 130, 246);
  } else if (prediction.predicted_class === 'Mild Impairment') {
    doc.setFillColor(254, 243, 199); // Yellow background
    doc.setDrawColor(245, 158, 11);
  } else {
    doc.setFillColor(254, 226, 226); // Red background
    doc.setDrawColor(239, 68, 68);
  }
  
  doc.roundedRect(margin, yPos, pageWidth - 2 * margin, resultBoxHeight, 3, 3, 'FD');
  
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Detected Condition:', margin + 8, yPos + 14);
  doc.setFontSize(14);
  doc.text(prediction.predicted_class, margin + 8, yPos + 26);
  
  // Confidence on right side
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Confidence:', pageWidth - margin - 60, yPos + 14);
  doc.setFontSize(18);
  doc.text(`${Math.round(prediction.confidence * 100)}%`, pageWidth - margin - 60, yPos + 28);
  
  yPos += resultBoxHeight + 20;

  // Class Probabilities Section
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('CLASS PROBABILITY DISTRIBUTION', margin, yPos);
  yPos += 12;

  // Table header
  doc.setFillColor(243, 244, 246);
  doc.rect(margin, yPos, pageWidth - 2 * margin, 10, 'F');
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Classification', margin + 5, yPos + 7);
  doc.text('Probability', pageWidth - margin - 35, yPos + 7);
  yPos += 10;

  // Table rows
  doc.setFont('helvetica', 'normal');
  const classes = Object.entries(prediction.class_probabilities);
  classes.forEach(([className, probability], index) => {
    if (index % 2 === 0) {
      doc.setFillColor(249, 250, 251);
      doc.rect(margin, yPos, pageWidth - 2 * margin, 10, 'F');
    }
    
    const isActive = className === prediction.predicted_class;
    if (isActive) {
      doc.setFont('helvetica', 'bold');
    } else {
      doc.setFont('helvetica', 'normal');
    }
    
    doc.text(className, margin + 5, yPos + 7);
    doc.text(`${Math.round(probability * 100)}%`, pageWidth - margin - 25, yPos + 7);
    
    // Progress bar
    const barWidth = 60;
    const barHeight = 4;
    const barX = pageWidth - margin - 100;
    const barY = yPos + 3;
    
    doc.setFillColor(229, 231, 235);
    doc.rect(barX, barY, barWidth, barHeight, 'F');
    
    // Color based on class
    if (className === 'No Impairment') {
      doc.setFillColor(34, 197, 94);
    } else if (className === 'Very Mild Impairment') {
      doc.setFillColor(59, 130, 246);
    } else if (className === 'Mild Impairment') {
      doc.setFillColor(245, 158, 11);
    } else {
      doc.setFillColor(239, 68, 68);
    }
    doc.rect(barX, barY, barWidth * probability, barHeight, 'F');
    
    yPos += 10;
  });

  yPos += 15;

  // Warning/Status Section
  if (!isHealthy) {
    doc.setFillColor(254, 243, 199);
    doc.setDrawColor(245, 158, 11);
    doc.roundedRect(margin, yPos, pageWidth - 2 * margin, 25, 3, 3, 'FD');
    
    doc.setTextColor(146, 64, 14);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('⚠ ATTENTION REQUIRED', margin + 8, yPos + 10);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const warningText = `Signs of ${prediction.predicted_class.toLowerCase()} have been detected. Please consult a qualified neurologist.`;
    doc.text(warningText, margin + 8, yPos + 19);
    yPos += 35;
  } else {
    doc.setFillColor(220, 252, 231);
    doc.setDrawColor(34, 197, 94);
    doc.roundedRect(margin, yPos, pageWidth - 2 * margin, 20, 3, 3, 'FD');
    
    doc.setTextColor(21, 128, 61);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('✓ NO IMPAIRMENT DETECTED', margin + 8, yPos + 13);
    yPos += 30;
  }

  // Medical Disclaimer
  yPos += 5;
  doc.setFillColor(249, 250, 251);
  doc.roundedRect(margin, yPos, pageWidth - 2 * margin, 40, 3, 3, 'F');
  
  doc.setTextColor(75, 85, 99);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('MEDICAL DISCLAIMER', margin + 8, yPos + 12);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  const disclaimer = [
    'This report is generated by an AI-assisted diagnostic tool for research and educational purposes only.',
    'The predictions made by this system should NOT be considered as medical advice or a definitive diagnosis.',
    'Always consult a qualified healthcare professional for accurate diagnosis and treatment recommendations.',
    'This tool uses CNN + SVM machine learning models trained on MRI imaging data.'
  ];
  
  disclaimer.forEach((line, index) => {
    doc.text(line, margin + 8, yPos + 22 + (index * 5));
  });

  // Footer
  const footerY = doc.internal.pageSize.getHeight() - 15;
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, footerY - 5, pageWidth - margin, footerY - 5);
  
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  addCenteredText('Alzheimer\'s Disease Detection System - CNN + SVM Based MRI Analysis', footerY, 8);
  addCenteredText('This is a computer-generated report. For medical decisions, always consult a healthcare professional.', footerY + 5, 7);

  // Save the PDF
  const fileName = `alzheimers_report_${new Date().toISOString().split('T')[0]}_${Date.now().toString(36)}.pdf`;
  doc.save(fileName);
};
