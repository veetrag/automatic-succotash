import React, { useState } from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { Play } from 'lucide-react';

export default function PersonaVoiceStep({ personaConfig, setPersonaConfig }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const updateConfig = (key, value) => {
    setPersonaConfig({ ...personaConfig, [key]: value });
  };

  const renderSelect = (label, key, options) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>{label}</label>
      <select 
        value={personaConfig[key]}
        onChange={(e) => updateConfig(key, e.target.value)}
        style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: '12px',
          padding: '12px 16px', color: 'var(--text-primary)', fontSize: '14px', appearance: 'none'
        }}
      >
        {options.map(opt => <option key={opt} value={opt} style={{ background: 'var(--surface)' }}>{opt}</option>)}
      </select>
    </div>
  );

  return (
    <div className="animate-fade-in-up">
      <SectionHeader 
        title="Persona & Voice" 
        description="Configure the AI instructor's appearance and vocal style for the simulation."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', '@media (min-width: 768px)': { gridTemplateColumns: '1fr 1fr' } }}>
        <Card>
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Visual Persona</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {renderSelect("Gender", "gender", ["Female", "Male", "Non-binary"])}
            {renderSelect("Ethnicity", "ethnicity", ["Asian", "Caucasian", "Black", "Hispanic", "Middle Eastern", "Mixed"])}
            {renderSelect("Dress", "dress", ["Formal", "Casual", "Business Casual", "Uniform"])}
            {renderSelect("Setting", "setting", ["Office", "Cubicle", "Meeting Room", "Cafe", "Reception", "Retail Store"])}
            {renderSelect("Emotion", "emotion", ["Neutral", "Friendly", "Angry", "Confused", "Assertive", "Frustrated", "Curious", "Supportive"])}
            {renderSelect("Role", "role", ["Manager", "Customer", "Colleague", "Direct Report", "Vendor"])}
          </div>
        </Card>

        <Card>
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Voice Profile</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {renderSelect("Language", "language", ["English", "Spanish", "French", "German", "Mandarin", "Hindi"])}
            {renderSelect("Accent", "accent", ["Indian English", "Singaporean English", "American English", "British English", "Australian English", "Global Neutral"])}
            
            <div style={{ marginTop: '20px', padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer' }}
              >
                <Play size={16} color="white" fill="white" />
              </button>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '4px', height: '30px' }}>
                {[...Array(20)].map((_, i) => {
                  // Fixed pseudo-random base heights based on index to avoid impure render function
                  const baseHeight = ((i * 7) % 70) + 20; 
                  return (
                    <div key={i} className={isPlaying ? "waveform-bar" : ""} style={{ 
                      width: '3px', 
                      background: 'var(--accent-violet)', 
                      borderRadius: '2px',
                      height: isPlaying ? `${baseHeight}%` : '20%',
                      transition: 'height 0.2s',
                      animationDelay: `${i * 0.05}s`
                    }} />
                  );
                })}
              </div>
            </div>
            {isPlaying && <p style={{ fontSize: '12px', color: 'var(--text-secondary)', textAlign: 'center', margin: 0 }}>Previewing Voice...</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}
