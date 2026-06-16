import React from 'react';
import { ChevronLeft, ChevronRight, Play, RefreshCw, PlusCircle } from 'lucide-react';

export default function StepControls({ 
  step, 
  setStep, 
  mode, 
  runWalkthroughDiff, 
  isDiffing, 
  increaseCount,
  resetWalkthrough
}) {
  const isWalkthrough = mode === 'walkthrough';

  if (!isWalkthrough) return null;

  return (
    <div className="control-bar">
      <div className="step-indicator-wrapper">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="step-badge">Step {step} of 4</span>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-light)' }}>
            {step === 1 && "Initial Render"}
            {step === 2 && "State Change Triggered"}
            {step === 3 && "Reconciliation & Diffing Process"}
            {step === 4 && "Surgical Real DOM Patch"}
          </span>
        </div>
        
        <div className="step-pills">
          {[1, 2, 3, 4].map((s) => (
            <div 
              key={s} 
              className={`step-pill ${s === step ? 'active' : ''} ${s < step ? 'completed' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="controls-actions">
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className="btn-secondary" 
            onClick={() => setStep(prev => Math.max(1, prev - 1))}
            disabled={step === 1 || isDiffing}
          >
            <ChevronLeft size={16} />
            Back
          </button>
          
          <button 
            className="btn-secondary" 
            onClick={() => setStep(prev => Math.min(4, prev + 1))}
            disabled={step === 4 || isDiffing || (step === 1 && !isDiffing) /* Force user to click Increase Count first */}
            title={step === 1 ? "Please click 'Increase Count' inside the panel to trigger state change" : ""}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {step === 1 && (
            <button 
              className="btn-primary" 
              onClick={increaseCount}
              style={{ background: 'var(--accent-amber)', color: 'var(--bg-base)' }}
            >
              <PlusCircle size={16} />
              Increase Count (setState)
            </button>
          )}

          {step === 3 && (
            <button 
              className="btn-primary" 
              onClick={runWalkthroughDiff}
              disabled={isDiffing}
            >
              <Play size={16} />
              {isDiffing ? "Diffing Walk..." : "Run Diff Algorithm"}
            </button>
          )}

          {step === 4 && (
            <button 
              className="btn-secondary" 
              onClick={resetWalkthrough}
              style={{ borderColor: 'var(--accent-blue)', color: 'var(--accent-blue)' }}
            >
              <RefreshCw size={16} />
              Reset Demonstration
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
