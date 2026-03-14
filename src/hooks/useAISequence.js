import { useState, useEffect } from 'react';

export function useAISequence(steps, delayMs = 800) {
  const [currentActionIndex, setCurrentActionIndex] = useState(-1);
  const [isComplete, setIsComplete] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const startSequence = () => {
    setIsActive(true);
    setCurrentActionIndex(0);
    setIsComplete(false);
  };

  useEffect(() => {
    if (!isActive) return;

    if (currentActionIndex < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentActionIndex(prev => prev + 1);
      }, delayMs);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setIsComplete(true);
      }, delayMs);
      return () => clearTimeout(timer);
    }
  }, [isActive, currentActionIndex, steps.length, delayMs]);

  return { 
    currentActionIndex, 
    isComplete, 
    isActive, 
    startSequence, 
    activeAction: currentActionIndex >= 0 ? steps[currentActionIndex] : null 
  };
}
