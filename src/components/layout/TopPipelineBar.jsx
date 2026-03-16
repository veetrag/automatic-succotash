import React from 'react';
import { mockPipelineSteps } from '../../data/mockPipeline';

export default function TopPipelineBar({ currentStep }) {
  // If we are at the final result step (currentStep === 9), we show all steps completed.
  
  return (
    <header className="pipelineBar">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, overflowX: 'auto', paddingRight: '20px' }}>
          {mockPipelineSteps.map((step, index) => {
            const isActive = currentStep === index;
            const isCompleted = currentStep > index;
            
            return (
              <React.Fragment key={step}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px',
                  opacity: isActive || isCompleted ? 1 : 0.4 
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: isActive ? 'var(--primary)' : (isCompleted ? 'var(--success)' : '#ffffff'),
                    border: isActive || isCompleted ? 'none' : '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: isActive || isCompleted ? '#fff' : 'var(--text-secondary)',
                  }}>
                    {isCompleted ? '✓' : (index + 1)}
                  </div>
                  <span style={{ 
                    fontSize: '14px', 
                    fontWeight: isActive ? '600' : '400',
                    color: isActive ? 'var(--primary)' : (isCompleted ? 'var(--text-primary)' : 'var(--text-secondary)'),
                    transition: 'all 0.3s ease'
                  }}>
                    {step}
                  </span>
                </div>
                
                {index < mockPipelineSteps.length - 1 && (
                  <div style={{
                    width: '24px',
                    height: '2px',
                    background: 'var(--border-soft)',
                    flexShrink: 0
                  }} />
                )}
              </React.Fragment>
            );
          })}
        </div>

      </div>
    </header>
  );
}
