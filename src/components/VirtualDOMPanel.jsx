import React from 'react';
import { motion } from 'framer-motion';

export default function VirtualDOMPanel({ step, mode, manualTextOld, manualTextNew, activeScanIndex, hasTriggeredManualDiff }) {
  const isWalkthrough = mode === 'walkthrough';

  // Walkthrough Nodes Definition
  const getWalkthroughNodeClass = (nodeId, originalClass = '') => {
    if (step === 1) return 'tree-node same';
    if (step === 2) {
      if (nodeId === 'h1') return 'tree-node changed active-scan';
      return 'tree-node same';
    }
    if (step === 3) {
      // Node-by-node diff walk
      const order = ['app', 'div', 'h1', 'button'];
      const activeNodeId = order[activeScanIndex];
      if (nodeId === activeNodeId) {
        return nodeId === 'h1' ? 'tree-node changed active-scan' : 'tree-node active-scan';
      }
      // If we already scanned h1, keep it highlighted amber
      if (nodeId === 'h1' && activeScanIndex > 2) {
        return 'tree-node changed';
      }
      return 'tree-node same';
    }
    if (step === 4) {
      if (nodeId === 'h1') return 'tree-node changed';
      return 'tree-node same';
    }
    return 'tree-node';
  };

  const getManualNodeClass = (type, index) => {
    if (!hasTriggeredManualDiff) return 'tree-node same';
    
    // We are running reconciliation in manual mode
    const order = ['root', 'child-0', 'child-1'];
    const activeNodeId = order[activeScanIndex];
    const currentNodeId = index === -1 ? 'root' : `child-${index}`;

    const isChanged = index === 1 && manualTextOld !== manualTextNew; // simulate second node changing if inputs differ

    if (currentNodeId === activeNodeId) {
      return isChanged ? 'tree-node changed active-scan' : 'tree-node active-scan';
    }
    if (isChanged && activeScanIndex >= 2) {
      return 'tree-node changed';
    }
    return 'tree-node same';
  };

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h3>
          <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-amber)' }}></span>
          Virtual DOM Tree View
        </h3>
        <span className="badge-edu" style={{ background: 'var(--accent-amber-bg)', color: 'var(--accent-amber)', borderColor: 'rgba(240, 165, 0, 0.3)' }}>
          VDOM
        </span>
      </div>

      <div className="panel-content" style={{ overflowY: 'auto' }}>
        {isWalkthrough ? (
          // Walkthrough DOM Tree View
          step === 2 ? (
            // Step 2 shows Old vs New side-by-side
            <div className="snapshots-grid">
              <div className="snapshot-pane" style={{ opacity: 0.5 }}>
                <div className="snapshot-title">Old snapshot</div>
                <div className="tree-container">
                  <div className="tree-node same">
                    <span className="tree-node-type">&lt;App&gt;</span>
                  </div>
                  <div style={{ width: '2px', height: '16px', background: 'var(--border)' }}></div>
                  <div className="tree-node same">
                    <span className="tree-node-type">&lt;div&gt;</span>
                  </div>
                  <div style={{ width: '2px', height: '16px', background: 'var(--border)' }}></div>
                  <div className="tree-node-children">
                    <div className="tree-node same">
                      <span className="tree-node-type">&lt;h1&gt;</span>
                      <div className="tree-node-props">Count: 0</div>
                    </div>
                    <div className="tree-node same">
                      <span className="tree-node-type">&lt;button&gt;</span>
                      <div className="tree-node-props">Increase</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="snapshot-pane">
                <div className="snapshot-title" style={{ color: 'var(--accent-amber)' }}>New snapshot (State Count = 1)</div>
                <div className="tree-container">
                  <div className="tree-node">
                    <span className="tree-node-type">&lt;App&gt;</span>
                  </div>
                  <div style={{ width: '2px', height: '16px', background: 'var(--border)' }}></div>
                  <div className="tree-node">
                    <span className="tree-node-type">&lt;div&gt;</span>
                  </div>
                  <div style={{ width: '2px', height: '16px', background: 'var(--border)' }}></div>
                  <div className="tree-node-children">
                    <motion.div 
                      layoutId="h1-vdom-glow" 
                      className="tree-node changed"
                      animate={{ scale: [1, 1.04, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <span className="tree-node-badge">Changed</span>
                      <span className="tree-node-type">&lt;h1&gt;</span>
                      <div className="tree-node-props" style={{ color: 'var(--text-light)' }}>Count: 1</div>
                    </motion.div>
                    <div className="tree-node same">
                      <span className="tree-node-type">&lt;button&gt;</span>
                      <div className="tree-node-props">Increase</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Walkthrough: Steps 1, 3, 4 standard rendering
            <div className="tree-container">
              {/* Tree node connections lines */}
              <svg className="tree-svg-canvas" viewBox="0 0 400 240">
                <line x1="200" y1="45" x2="200" y2="85" stroke="var(--border)" strokeWidth="2" />
                <line x1="200" y1="135" x2="100" y2="185" stroke="var(--border)" strokeWidth="2" />
                <line x1="200" y1="135" x2="300" y2="185" stroke="var(--border)" strokeWidth="2" />
              </svg>

              {/* Node App */}
              <div className={getWalkthroughNodeClass('app')}>
                {step === 3 && activeScanIndex === 0 && <span className="tree-node-badge same-badge">Comparing...</span>}
                <span className="tree-node-type">&lt;App&gt;</span>
              </div>

              {/* Node Div */}
              <div className={getWalkthroughNodeClass('div')} style={{ marginTop: '10px' }}>
                {step === 3 && activeScanIndex === 1 && <span className="tree-node-badge same-badge">Comparing...</span>}
                <span className="tree-node-type">&lt;div&gt;</span>
              </div>

              {/* Children Row */}
              <div className="tree-node-children" style={{ marginTop: '20px' }}>
                {/* Node H1 */}
                <div className={getWalkthroughNodeClass('h1')}>
                  {step === 2 && <span className="tree-node-badge">State Change</span>}
                  {step === 3 && activeScanIndex === 2 && <span className="tree-node-badge">Changed!</span>}
                  {step === 4 && <span className="tree-node-badge" style={{ background: 'var(--accent-green)', color: 'white' }}>Patched</span>}
                  <span className="tree-node-type">&lt;h1&gt;</span>
                  <div className="tree-node-props">
                    {step >= 2 ? 'Count: 1' : 'Count: 0'}
                  </div>
                </div>

                {/* Node Button */}
                <div className={getWalkthroughNodeClass('button')}>
                  {step === 3 && activeScanIndex === 3 && <span className="tree-node-badge same-badge">Unchanged</span>}
                  <span className="tree-node-type">&lt;button&gt;</span>
                  <div className="tree-node-props">Increase</div>
                </div>
              </div>
            </div>
          )
        ) : (
          // Manual Playground DOM Tree View
          <div className="tree-container">
            <svg className="tree-svg-canvas" viewBox="0 0 400 240">
              <line x1="200" y1="45" x2="100" y2="105" stroke="var(--border)" strokeWidth="2" />
              <line x1="200" y1="45" x2="300" y2="105" stroke="var(--border)" strokeWidth="2" />
            </svg>

            <div className={getManualNodeClass('root', -1)}>
              {activeScanIndex === 0 && <span className="tree-node-badge same-badge">Scanning</span>}
              <span className="tree-node-type">&lt;Container&gt;</span>
            </div>

            <div className="tree-node-children" style={{ marginTop: '30px' }}>
              <div className={getManualNodeClass('child-0', 0)}>
                {activeScanIndex === 1 && <span className="tree-node-badge same-badge">No change</span>}
                <span className="tree-node-type">&lt;span&gt;</span>
                <div className="tree-node-props">"Hello"</div>
              </div>

              <div className={getManualNodeClass('child-1', 1)}>
                {hasTriggeredManualDiff && activeScanIndex === 2 && manualTextOld !== manualTextNew && (
                  <span className="tree-node-badge">Changed!</span>
                )}
                {hasTriggeredManualDiff && activeScanIndex === 2 && manualTextOld === manualTextNew && (
                  <span className="tree-node-badge same-badge">Same</span>
                )}
                <span className="tree-node-type">&lt;span&gt;</span>
                <div className="tree-node-props">
                  {activeScanIndex >= 2 ? `"${manualTextNew}"` : `"${manualTextOld}"`}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
