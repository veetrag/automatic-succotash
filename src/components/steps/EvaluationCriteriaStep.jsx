import React from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { Trash2, Edit2, Plus, Target } from 'lucide-react';

export default function EvaluationCriteriaStep({ criteria, setCriteria }) {
  
  return (
    <div className="animate-fade-in-up">
      <SectionHeader 
        title="Evaluation Criteria" 
        description="Define the rubrics the AI will use to evaluate user performance during the simulation."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', '@media (min-width: 768px)': { gridTemplateColumns: '3fr 2fr' } }}>
        <div>
          <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '16px' }}>Scoring Metrics ({criteria.length}/5)</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {criteria.map((item, idx) => (
              <Card key={idx} style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>{item}</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                   <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><Edit2 size={16} /></button>
                   <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><Trash2 size={16} /></button>
                </div>
              </Card>
            ))}
          </div>
          {criteria.length < 5 && (
            <button className="secondaryButton" style={{ marginTop: '16px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Plus size={16} /> Add Criterion
            </button>
          )}
        </div>

        <div>
          <Card elevated style={{ background: 'linear-gradient(180deg, rgba(25, 33, 54, 0.6), rgba(18, 25, 43, 0.8))', textAlign: 'center', padding: '32px 20px' }}>
             <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '24px' }}>Evaluation Preview</h3>
             
             <div style={{ margin: '0 auto 24px', width: '120px', height: '120px', borderRadius: '50%', border: '4px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <span style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--text-primary)' }}>- / -</span>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Score</span>
             </div>

             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--accent-cyan)' }}>
                <Target size={16} />
                <span style={{ fontSize: '13px', fontWeight: '500' }}>Skill Radar Active</span>
             </div>
             <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: '1.5' }}>
               A visual skill radar and detailed numeric score will be generated for users based on these criteria.
             </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
