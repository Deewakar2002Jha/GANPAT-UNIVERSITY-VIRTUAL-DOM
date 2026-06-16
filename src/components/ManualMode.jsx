import React from 'react';
import { Play, RotateCcw } from 'lucide-react';

export default function ManualMode({
  mode,
  manualTextOld,
  setManualTextOld,
  manualTextNew,
  setManualTextNew,
  isDiffing,
  runManualDiff,
  resetManualMode,
  hasTriggeredManualDiff,
  step
}) {
  if (mode !== 'manual') return null;

  return (
    <div className="manual-inputs">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h4 style={{ color: 'var(--text-light)', fontSize: '15px', fontWeight: 600 }}>
            Interactive Classroom Playground
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Enter custom text to view node-by-node comparisons.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn-primary"
            onClick={runManualDiff}
            disabled={isDiffing || !manualTextOld.trim() || !manualTextNew.trim()}
          >
            <Play size={16} />
            {isDiffing ? "Reconciling..." : "Run Reconciliation"}
          </button>
          
          <button 
            className="btn-secondary"
            onClick={resetManualMode}
            disabled={isDiffing || (!manualTextOld && !manualTextNew && !hasTriggeredManualDiff)}
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </div>

      <div className="manual-grid">
        <div className="input-group">
          <label htmlFor="old-ui-input">Old Component text state</label>
          <input
            id="old-ui-input"
            type="text"
            className="input-field"
            value={manualTextOld}
            onChange={(e) => setManualTextOld(e.target.value)}
            placeholder="e.g., Hello"
            disabled={isDiffing}
          />
        </div>

        <div className="input-group">
          <label htmlFor="new-ui-input">New Component text state</label>
          <input
            id="new-ui-input"
            type="text"
            className="input-field"
            value={manualTextNew}
            onChange={(e) => setManualTextNew(e.target.value)}
            placeholder="e.g., Hello React"
            disabled={isDiffing}
          />
        </div>
      </div>

      {hasTriggeredManualDiff && (
        <div style={{
          marginTop: '4px',
          padding: '10px 14px',
          background: 'rgba(88, 166, 255, 0.05)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-sm)',
          fontSize: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <strong>Playground Status: </strong>
            {isDiffing ? (
              <span style={{ color: 'var(--accent-amber)' }}>React Fiber is matching node trees...</span>
            ) : step >= 4 ? (
              <span style={{ color: 'var(--accent-green)' }}>DOM Patched Successfully!</span>
            ) : (
              <span style={{ color: 'var(--text-muted)' }}>Ready for reconciliation.</span>
            )}
          </div>
          {manualTextOld === manualTextNew && !isDiffing && (
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
              Note: Both states are identical; no DOM patch will trigger.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
