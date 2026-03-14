import React, { useState } from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { UploadCloud, Shield, CheckCircle } from 'lucide-react';

export default function PublishStep({ publishTarget, setPublishTarget, nextStep }) {
  const [difficulty, setDifficulty] = useState(2); // 1-4
  
  const difficultyLevels = ["Easy", "Intermediate", "Hard", "Expert"];

  return (
    <div className="animate-fade-in-up">
      <SectionHeader 
        title="Publish Experience" 
        description="Select destination and set baseline difficulty for the generated simulation."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', '@media (min-width: 768px)': { gridTemplateColumns: '1fr 1fr' } }}>
        <Card>
          <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '16px' }}>Destination</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Where should this learning experience be deployed?
          </p>

          <select 
            value={publishTarget}
            onChange={(e) => setPublishTarget(e.target.value)}
            style={{
              width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: '12px',
              padding: '12px 16px', color: 'var(--text-primary)', fontSize: '14px', appearance: 'none', marginBottom: '24px'
            }}
          >
            <option value="" disabled style={{ background: 'var(--surface)' }}>Select Destination...</option>
            <option value="Program" style={{ background: 'var(--surface)' }}>Program</option>
            <option value="Cohort" style={{ background: 'var(--surface)' }}>Cohort</option>
            <option value="Learning Path" style={{ background: 'var(--surface)' }}>Learning Path</option>
            <option value="Simulation Library" style={{ background: 'var(--surface)' }}>Simulation Library</option>
          </select>

          <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '16px' }}>Baseline Difficulty</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', padding: '0 4px' }}>
             {difficultyLevels.map((lvl, i) => (
                <span key={lvl} style={{ 
                  fontSize: '12px', 
                  fontWeight: difficulty === i + 1 ? '600' : '400',
                  color: difficulty === i + 1 ? 'var(--accent-blue)' : 'var(--text-secondary)'
                }}>
                  {lvl}
                </span>
             ))}
          </div>

          <div style={{ position: 'relative', width: '100%', height: '32px', display: 'flex', alignItems: 'center' }}>
             <div style={{ position: 'absolute', width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }} />
             <div style={{ 
               position: 'absolute', height: '4px', background: 'var(--accent-blue)', borderRadius: '2px',
               width: `${((difficulty - 1) / 3) * 100}%`, transition: 'width 0.3s ease'
             }} />
             <input 
               type="range" 
               min="1" max="4" 
               value={difficulty}
               onChange={(e) => setDifficulty(parseInt(e.target.value))}
               style={{
                 width: '100%', position: 'absolute', opacity: 0, cursor: 'pointer', height: '100%'
               }}
             />
             <div style={{
               position: 'absolute', width: '16px', height: '16px', background: 'white', borderRadius: '50%',
               boxShadow: '0 0 10px rgba(91, 140, 255, 0.5)',
               left: `calc(${((difficulty - 1) / 3) * 100}% - 8px)`, pointerEvents: 'none', transition: 'left 0.3s ease'
             }} />
          </div>
        </Card>

        <div>
          <Card elevated style={{ background: 'linear-gradient(180deg, rgba(25, 33, 54, 0.6), rgba(18, 25, 43, 0.8))', padding: '32px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
               <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(34, 197, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 <Shield size={24} color="var(--success)" />
               </div>
               <div>
                 <h4 style={{ fontSize: '16px', color: 'var(--text-primary)', margin: 0 }}>Enterprise Ready</h4>
                 <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>SCORM & xAPI compliant</p>
               </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={16} color="var(--accent-cyan)" /> <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>Analytics tracking enabled</span></div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={16} color="var(--accent-cyan)" /> <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>Mobile responsive</span></div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={16} color="var(--accent-cyan)" /> <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>Accessibility checked</span></div>
            </div>

            <button 
              className="primaryButton" 
              onClick={nextStep} 
              disabled={!publishTarget}
              style={{ width: '100%', padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', fontSize: '16px' }}
            >
              <UploadCloud size={20} /> Deploy Experience
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}
