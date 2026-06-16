import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StatePanel({ count, step, mode, manualTextOld, manualTextNew, activeStepState }) {
  // Determine text based on mode and step
  const isWalkthrough = mode === 'walkthrough';
  
  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3>
          <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-blue)' }}></span>
          Component State
        </h3>
        <span className="badge-edu" style={{ fontSize: '10px' }}>State</span>
      </div>
      
      <div className="panel-content">
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          {isWalkthrough 
            ? "This represents the internal state inside your React component." 
            : "Define the content states to trigger Virtual DOM Reconciliation."}
        </p>

        <div className="state-container">
          <div style={{ color: '#ff7b72', marginBottom: '8px' }}>
            <span style={{ color: '#ff7b72' }}>const</span> [state, setState] = useState(&#123;
          </div>
          
          <div style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {isWalkthrough ? (
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span className="state-key">count:</span>
                
                {step === 1 && (
                  <motion.span 
                    key="count-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="state-val"
                  >
                    0
                  </motion.span>
                )}
                
                {step === 2 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span className="state-val old-state">0</span>
                    <span style={{ color: 'var(--text-muted)' }}>→</span>
                    <motion.span 
                      key="count-1-glow"
                      initial={{ opacity: 0, scale: 1.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="state-val new-state"
                    >
                      1
                    </motion.span>
                  </div>
                )}
                
                {step >= 3 && (
                  <span className="state-val" style={{ color: 'var(--accent-amber)' }}>
                    1
                  </span>
                )}
              </div>
            ) : (
              // Manual Mode State Display
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="state-key">oldUI:</span>
                  <span className="state-val" style={{ color: '#a5d6ff' }}>"{manualTextOld}"</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="state-key">newUI:</span>
                  <span className="state-val" style={{ color: 'var(--accent-amber)' }}>"{manualTextNew}"</span>
                </div>
              </div>
            )}
          </div>
          
          <div style={{ color: '#ff7b72', marginTop: '8px' }}>
            &#125;);
          </div>
        </div>

        <div style={{ 
          marginTop: 'auto', 
          padding: '12px', 
          background: 'rgba(88, 166, 255, 0.05)', 
          border: '1px dashed rgba(88, 166, 255, 0.2)',
          borderRadius: 'var(--radius-sm)',
          fontSize: '11px',
          color: 'var(--text-muted)'
        }}>
          <strong>Insight:</strong> In React, UI is a function of State: <code style={{ fontSize: '10px', padding: '2px 4px' }}>UI = f(State)</code>. When State changes, React triggers a re-render.
        </div>
      </div>
    </div>
  );
}
