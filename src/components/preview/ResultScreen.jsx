import React from 'react';
import { Card } from '../common/Card';

import { Star, Clock, ShieldCheck, RefreshCw, BarChart2, Eye, Edit } from 'lucide-react';

export default function ResultScreen() {
  
  return (
    <div className="animate-fade-in-up">
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'rgba(34, 197, 94, 0.1)', color: 'var(--success)', borderRadius: '20px', fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>
          <ShieldCheck size={18} /> Experience Published Successfully
        </div>
        <h1 style={{ fontSize: '32px', color: 'var(--text-primary)', marginBottom: '8px', letterSpacing: '-0.02em' }}>
          Customer Service Escalation AI
        </h1>
        <p style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>Ready for learners.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', '@media (min-width: 900px)': { gridTemplateColumns: '1.5fr 1fr' } }}>
        
        {/* Left Column: Preview Map & Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card style={{ padding: 0, overflow: 'hidden', border: '1px solid rgba(91, 140, 255, 0.2)' }}>
            <div style={{ height: '280px', background: 'url("https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800") center/cover no-repeat', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent, rgba(11, 16, 32, 0.9))' }} />
              <div style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--surface)', border: '2px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                      <img src="https://i.pravatar.cc/100?img=47" alt="AI Agent" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '18px', color: 'white', margin: '0 0 4px 0' }}>Hi, I'm Sarah.</h3>
                      <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', margin: 0 }}>Let's begin the simulation.</p>
                    </div>
                 </div>
              </div>
            </div>
            <div style={{ display: 'flex', borderTop: '1px solid var(--border)' }}>
               <button className="secondaryButton" style={{ flex: 1, borderRadius: 0, border: 'none', borderRight: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px' }}>
                 <Eye size={18} /> Preview Experience
               </button>
               <button className="secondaryButton" style={{ flex: 1, borderRadius: 0, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px' }}>
                 <Edit size={18} /> Edit Experience
               </button>
            </div>
          </Card>

          <Card>
            <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '16px' }}>Regeneration Actions</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {["Regenerate Simulation", "Regenerate Avatar", "Regenerate Quiz", "Regenerate Debrief"].map(action => (
                <button key={action} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '8px 16px', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}>
                  <RefreshCw size={14} /> {action}
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column: Stats & Trust */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card elevated style={{ background: 'linear-gradient(180deg, rgba(25, 33, 54, 0.8), rgba(18, 25, 30, 0.9))' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
               <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', margin: 0 }}>Quality Rating</h3>
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                 <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--warning)', lineHeight: 1 }}>4.8</span>
                 <div style={{ display: 'flex', gap: '2px', color: 'var(--warning)' }}>
                   <Star size={16} fill="currentColor" />
                   <Star size={16} fill="currentColor" />
                   <Star size={16} fill="currentColor" />
                   <Star size={16} fill="currentColor" />
                   <Star size={16} fill="currentColor" opacity={0.5} />
                 </div>
               </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
               {[
                 { label: "Scenario realism", val: "Excellent" },
                 { label: "Learning objective alignment", val: "92%" },
                 { label: "Character authenticity", val: "Strong" },
                 { label: "Content coverage", val: "Complete" }
               ].map((factor, i) => (
                 <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                   <span style={{ color: 'var(--text-secondary)' }}>{factor.label}</span>
                   <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{factor.val}</span>
                 </div>
               ))}
            </div>
          </Card>

          <Card style={{ background: 'rgba(91, 140, 255, 0.05)', borderColor: 'rgba(91, 140, 255, 0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
               <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-violet))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                 <Clock size={20} color="white" />
               </div>
               <div>
                 <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', margin: '0 0 8px 0' }}>Time Saved</h3>
                 <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                   AI saved <strong>6 hours</strong> of instructional design work generating this experience.
                 </p>
               </div>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}
