import { useState } from 'react';

export function useStepNavigation(initialStep = 0) {
  const [currentStep, setCurrentStep] = useState(initialStep);

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => Math.max(0, prev - 1));
  const goToStep = (step) => setCurrentStep(step);

  return { currentStep, nextStep, prevStep, goToStep, setCurrentStep };
}
