import React, { useEffect } from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { useAISequence } from '../../hooks/useAISequence';
import { mockAvatars } from '../../data/mockAvatars';
import { Check } from 'lucide-react';

const avatarSequence = [
  "Analyzing persona attributes...",
  "Generating facial structure...",
  "Synthesizing voice profile...",
  "Rendering avatar options..."
];

export default function AvatarGenerationStep({ personaConfig, selectedAvatar, setSelectedAvatar, nextStep }) {
  const { currentActionIndex, isComplete, isActive, startSequence, activeAction } = useAISequence(avatarSequence, 1000);

  useEffect(() => {
    if (!isActive && !selectedAvatar) {
       // Wait a beat before showing generate button logic if needed, but user manually clicks to start
    }
  }, [isActive, selectedAvatar]);

  return (
    <div className="animate-fade-in-up">
      <SectionHeader 
        title="Avatar Generation" 
        description="Our AI models will now render high-fidelity avatars based on your persona settings."
      />

      {!isActive && !isComplete && (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <button className="primaryButton" style={{ padding: '16px 32px', fontSize: '16px' }} onClick={startSequence}>
            Generate Avatar
          </button>
        </div>
      )}

      {isActive && !isComplete && (
        <Card style={{ margin: '40px auto', maxWidth: '500px', textAlign: 'center', padding: '40px' }}>
           <div style={{ width: '48px', height: '48px', margin: '0 auto 24px', borderRadius: '50%', background: 'var(--primary)', opacity: 0.8 }} className="animate-pulse" />
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
             {avatarSequence.map((step, idx) => (
                <div key={idx} style={{ 
                  display: 'flex', alignItems: 'center', gap: '12px',
                  opacity: currentActionIndex >= idx ? 1 : 0.2,
                  color: currentActionIndex === idx ? 'var(--primary)' : 'var(--text-primary)',
                  transition: 'all 0.4s ease'
                }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: currentActionIndex > idx ? 'none' : '1px solid currentColor', background: currentActionIndex > idx ? 'var(--success)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {currentActionIndex > idx && <Check size={10} color="white" />}
                  </div>
                  <span style={{ fontSize: '14px' }}>{step}</span>
                </div>
             ))}
           </div>
        </Card>
      )}

      {isComplete && (
        <div className="animate-fade-in-up">
          <h3 style={{ fontSize: '18px', textAlign: 'center', marginBottom: '32px' }}>Select an Avatar</h3>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {mockAvatars.map((avatar, idx) => (
              <div key={avatar.id} style={{ animationDelay: `${idx * 0.15}s` }} className="animate-fade-in-up">
                <Card 
                  elevated={selectedAvatar === avatar.id}
                  style={{ 
                    cursor: 'pointer',
                    width: '220px',
                    borderColor: selectedAvatar === avatar.id ? 'var(--primary)' : 'transparent',
                    boxShadow: selectedAvatar === avatar.id ? '0 0 0 2px var(--primary)' : 'var(--shadow-soft)',
                    padding: '8px',
                    transition: 'all 0.2s',
                    transform: selectedAvatar === avatar.id ? 'translateY(-4px)' : 'none'
                  }}
                  onClick={() => setSelectedAvatar(avatar.id)}
                >
                  <img src={avatar.imageUrl} alt={avatar.name} style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '12px', display: 'block' }} />
                  <div style={{ padding: '12px', textAlign: 'center', fontSize: '14px', fontWeight: '500' }}>
                    {avatar.name}
                  </div>
                </Card>
              </div>
            ))}
          </div>
          
          {selectedAvatar && (
            <div style={{ marginTop: '40px', textAlign: 'center' }} className="animate-fade-in-up">
              <button className="primaryButton" onClick={nextStep} style={{ padding: '12px 32px' }}>Confirm Selection</button>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
