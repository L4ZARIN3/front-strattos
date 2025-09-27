import { useState, useCallback } from 'react';

export interface UseStepNavigationReturn<T> {
  currentStep: T;
  goToStep: (step: T) => void;
  nextStep: (steps: T[]) => void;
  previousStep: (steps: T[]) => void;
  isFirstStep: (steps: T[]) => boolean;
  isLastStep: (steps: T[]) => boolean;
  getCurrentStepIndex: (steps: T[]) => number;
  reset: (initialStep: T) => void;
}

export const useStepNavigation = <T>(initialStep: T): UseStepNavigationReturn<T> => {
  const [currentStep, setCurrentStep] = useState<T>(initialStep);

  const goToStep = useCallback((step: T) => {
    setCurrentStep(step);
  }, []);

  const getCurrentStepIndex = useCallback((steps: T[]) => {
    return steps.indexOf(currentStep);
  }, [currentStep]);

  const nextStep = useCallback((steps: T[]) => {
    const currentIndex = getCurrentStepIndex(steps);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  }, [getCurrentStepIndex]);

  const previousStep = useCallback((steps: T[]) => {
    const currentIndex = getCurrentStepIndex(steps);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  }, [getCurrentStepIndex]);

  const isFirstStep = useCallback((steps: T[]) => {
    return getCurrentStepIndex(steps) === 0;
  }, [getCurrentStepIndex]);

  const isLastStep = useCallback((steps: T[]) => {
    return getCurrentStepIndex(steps) === steps.length - 1;
  }, [getCurrentStepIndex]);

  const reset = useCallback((resetStep: T) => {
    setCurrentStep(resetStep);
  }, []);

  return {
    currentStep,
    goToStep,
    nextStep,
    previousStep,
    isFirstStep,
    isLastStep,
    getCurrentStepIndex,
    reset,
  };
};

export default useStepNavigation;