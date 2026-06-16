import React from 'react';

export default function RealDOMPanel({ step, mode, manualTextOld, manualTextNew, triggerFlash, increaseCount }) {
  const isWalkthrough = mode === 'walkthrough';

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3>
          <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-green)' }}></span>
          Real DOM (Browser)
        </h3>
        <span className="badge-edu" style={{ background: 'var(--accent-green-bg)', color: 'var(--accent-green)', borderColor: 'rgba(63, 185, 80, 0.3)' }}>
          Rendered
        </span>
      </div>

      <div className="panel-content">
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          The actual painted output in the client's web browser viewport.
        </p>

        {/* Browser Mock Wrapper */}
        <div className="browser-mock">
          <div className="browser-header">
            <span className="browser-dot red"></span>
            <span className="browser-dot yellow"></span>
            <span className="browser-dot green"></span>
            <span className="browser-address">https://localhost:3000/demo</span>
          </div>

          <div className="browser-body">
            {isWalkthrough ? (
              <>
                <div className={`browser-preview-count ${triggerFlash ? 'flash-update' : ''}`}>
                  Count: {step >= 4 ? '1' : '0'}
                </div>
                <button 
                  className="browser-btn" 
                  onClick={increaseCount}
                  disabled={step !== 1}
                >
                  Increase Count
                </button>
              </>
            ) : (
              <div style={{ display: 'flex', gap: '8px', flexDirection: 'column', alignItems: 'center' }}>
                <span className="browser-preview-txt" style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                  Container content:
                </span>
                <div 
                  className={`browser-preview-count ${triggerFlash ? 'flash-update' : ''}`}
                  style={{ fontSize: '20px', fontWeight: 600 }}
                >
                  Hello {step >= 4 ? manualTextNew : manualTextOld}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* HTML Inspector code view */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.5px' }}>
            HTML Elements Inspector
          </span>
          <div className="inspector-code">
            <div>&lt;<span className="tag-name">div</span> <span className="attr-name">id</span>=<span className="attr-val">"root"</span>&gt;</div>
            <div style={{ paddingLeft: '16px' }}>&lt;<span className="tag-name">div</span> <span className="attr-name">class</span>=<span className="attr-val">"app"</span>&gt;</div>
            
            {isWalkthrough ? (
              // Walkthrough inspector code
              <div style={{ paddingLeft: '32px' }}>
                {step >= 4 ? (
                  <div className="dom-changed-line">
                    &lt;<span className="tag-name">h1</span>&gt;Count: 1&lt;/<span className="tag-name">h1</span>&gt;
                  </div>
                ) : (
                  <div>
                    &lt;<span className="tag-name">h1</span>&gt;Count: 0&lt;/<span className="tag-name">h1</span>&gt;
                  </div>
                )}
                <div>&lt;<span className="tag-name">button</span>&gt;Increase Count&lt;/<span className="tag-name">button</span>&gt;</div>
              </div>
            ) : (
              // Manual playground inspector code
              <div style={{ paddingLeft: '32px' }}>
                <div>&lt;<span className="tag-name">span</span>&gt;Hello &lt;/<span className="tag-name">span</span>&gt;</div>
                {step >= 4 ? (
                  <div className="dom-changed-line">
                    &lt;<span className="tag-name">span</span>&gt;{manualTextNew}&lt;/<span className="tag-name">span</span>&gt;
                  </div>
                ) : (
                  <div>
                    &lt;<span className="tag-name">span</span>&gt;{manualTextOld}&lt;/<span className="tag-name">span</span>&gt;
                  </div>
                )}
              </div>
            )}
            
            <div style={{ paddingLeft: '16px' }}>&lt;/<span className="tag-name">div</span>&gt;</div>
            <div>&lt;/<span className="tag-name">div</span>&gt;</div>
          </div>
        </div>

        <div style={{ 
          fontSize: '11px', 
          color: 'var(--text-muted)', 
          background: 'rgba(63, 185, 80, 0.05)', 
          border: '1px dashed rgba(63, 185, 80, 0.2)',
          borderRadius: 'var(--radius-sm)',
          padding: '10px'
        }}>
          <strong>Reconciliation payoff:</strong> Only the highlighted line was repainted. The parent wrapper and sibling elements were completely untouched.
        </div>
      </div>
    </div>
  );
}
