import React, { useState } from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { Card } from '../common/Card';
import { simulationTypes } from '../../data/mockFlow';
import { GripVertical, X } from 'lucide-react';

export default function ExperienceDesignStep({ learningFlow, setLearningFlow }) {
  const [draggedItemIndex, setDraggedItemIndex] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedItemIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index);
  };

  const handleDragEnter = (e, index) => {
    e.preventDefault();
    if (draggedItemIndex === null || draggedItemIndex === index) return;
    
    const newFlow = [...learningFlow];
    const draggedItem = newFlow[draggedItemIndex];
    
    newFlow.splice(draggedItemIndex, 1);
    newFlow.splice(index, 0, draggedItem);
    
    setDraggedItemIndex(index);
    setLearningFlow(newFlow);
  };

  const handleDragEnd = () => {
    setDraggedItemIndex(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  return (
    <div className="animate-fade-in-up">
      <SectionHeader 
        title="Experience Design" 
        description="Review the generated learning flow and select the type of simulation AI to embed."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', '@media (min-width: 768px)': { gridTemplateColumns: '3fr 2fr' } }}>
        <div>
          <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '16px' }}>Generated Learning Flow</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {learningFlow.map((block, idx) => (
              <div 
                key={block.id}
                draggable
                onDragStart={(e) => handleDragStart(e, idx)}
                onDragEnter={(e) => handleDragEnter(e, idx)}
                onDragEnd={handleDragEnd}
                onDragOver={handleDragOver}
                style={{ 
                  opacity: draggedItemIndex === idx ? 0.5 : 1,
                  cursor: 'grab'
                }}
              >
                <Card className="stagger-1 animate-fade-in-up" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <GripVertical size={16} color="var(--text-secondary)" />
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>
                    {idx + 1}
                  </div>
                  <span style={{ flex: 1, fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                    {block.type}
                  </span>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', opacity: 0.5, transition: 'opacity 0.2s', ':hover': { opacity: 1 } }}>
                    <X size={16} color="var(--text-primary)" />
                  </button>
                </Card>
              </div>
            ))}
          </div>
          <button className="secondaryButton" style={{ marginTop: '16px', width: '100%' }}>Add Block</button>
        </div>

        <div>
          <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '16px' }}>Simulation Gametype</h3>
          <Card style={{ padding: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {simulationTypes.map(type => (
                <div key={type} className="secondaryButton" style={{ 
                  textAlign: 'left', padding: '12px', background: type === 'Customer Service AI' ? 'rgba(91, 140, 255, 0.1)' : 'transparent',
                  border: type === 'Customer Service AI' ? '1px solid var(--primary)' : '1px solid var(--border)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '14px', fontWeight: type === 'Customer Service AI' ? '600' : '400', color: type === 'Customer Service AI' ? 'var(--primary)' : 'var(--text-primary)' }}>
                      {type}
                    </span>
                    {type === 'Customer Service AI' && (
                      <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white' }} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
