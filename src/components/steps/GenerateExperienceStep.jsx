import React, { useEffect } from 'react';
import { useAISequence } from '../../hooks/useAISequence';
import { Card } from '../common/Card';
import { CheckCircle2, Sparkles, Check } from 'lucide-react';

const genSequence = [
  "Extracting learning signals...",
  "Designing learning experience...",
  "Generating simulation dialogue...",
  "Creating quiz questions...",
  "Preparing instructor debrief...",
  "Generating AI instructor video..."
];

export default function GenerateExperienceStep({ generationComplete, setGenerationComplete, nextStep }) {
  const { currentActionIndex, isComplete, isActive, startSequence } = useAISequence(genSequence, 800);

  useEffect(() => {
    if (!generationComplete && !isActive) {
       startSequence();
    }
    if (isComplete && !generationComplete) {
      setGenerationComplete(true);
    }
  }, [generationComplete, isActive, isComplete, startSequence, setGenerationComplete]);

  return (
    <div className="animate-fade-in-up" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      {!isComplete ? (
        <div style={{ textAlign: 'center', maxWidth: '600px', width: '100%' }}>
          <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-violet))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-glow)' }} className="animate-pulse">
               <Sparkles size={32} color="white" />
            </div>
          </div>
          <h2 style={{ fontSize: '24px', marginBottom: '32px' }}>Crafting Learning Experience...</h2>
          
          <Card style={{ textAlign: 'left', padding: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {genSequence.map((step, idx) => (
                <div key={idx} style={{ 
                  display: 'flex', alignItems: 'center', gap: '16px',
                  opacity: currentActionIndex >= idx ? 1 : 0.2,
                  color: currentActionIndex === idx ? 'var(--accent-cyan)' : 'var(--text-primary)',
                  transition: 'all 0.4s ease'
                }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: currentActionIndex > idx ? 'none' : '1px solid currentColor', background: currentActionIndex > idx ? 'var(--success)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {currentActionIndex > idx && <Check size={12} color="white" />}
                  </div>
                  <span style={{ fontSize: '15px' }}>{step}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ) : (
        <div className="animate-fade-in-up" style={{ textAlign: 'center', maxWidth: '600px', width: '100%' }}>
          <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(34, 197, 94, 0.3)' }}>
               <CheckCircle2 size={32} color="white" />
            </div>
          </div>
          <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>Experience Successfully Generated</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Your AI-powered learning journey is ready for review.</p>
          
          <Card style={{ textAlign: 'left', padding: '24px', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Check size={16} color="var(--success)" /> <span style={{ fontSize: '14px' }}>AI persona created</span></div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Check size={16} color="var(--success)" /> <span style={{ fontSize: '14px' }}>Simulation dialogue written</span></div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Check size={16} color="var(--success)" /> <span style={{ fontSize: '14px' }}>Quiz generated</span></div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Check size={16} color="var(--success)" /> <span style={{ fontSize: '14px' }}>Debrief created</span></div>
          </Card>

          <button className="primaryButton" onClick={nextStep} style={{ width: '100%', padding: '16px', fontSize: '16px' }}>Proceed to Evaluation Setup</button>
        </div>
      )}

    </div>
  );
}
