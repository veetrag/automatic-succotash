import React from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';

export default function SimulationDetailsStep() {
  return (
    <div className="animate-fade-in-up">
      <SectionHeader 
        title="Simulation Details" 
        description="Provide context for the learning experience. This helps our AI tailor the content accurately."
      />

      <Card>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>Simulation Context</label>
            <textarea 
              placeholder="e.g., A scenario dealing with an angry retail customer demanding a refund without a receipt."
              style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: '12px',
                padding: '12px 16px', color: 'var(--text-primary)', fontSize: '14px', minHeight: '100px', resize: 'vertical'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'revert', gap: '24px', '@media (min-width: 768px)': { gridTemplateColumns: '1fr 1fr' } }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>Purpose of Simulation</label>
              <input 
                type="text" 
                placeholder="e.g., Conflict Resolution Training"
                style={{
                  background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: '12px',
                  padding: '12px 16px', color: 'var(--text-primary)', fontSize: '14px'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>Target Audience</label>
              <input 
                type="text" 
                placeholder="e.g., Junior Store Managers"
                style={{
                  background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: '12px',
                  padding: '12px 16px', color: 'var(--text-primary)', fontSize: '14px'
                }}
              />
            </div>
          </div>

        </div>
      </Card>
      
      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
         <button className="secondaryButton" style={{ fontSize: '13px', padding: '8px 16px' }}>Skip for now</button>
      </div>
    </div>
  );
}
