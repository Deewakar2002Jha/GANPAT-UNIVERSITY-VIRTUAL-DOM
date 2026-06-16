import React from 'react';
import { HelpCircle } from 'lucide-react';

export default function ExplanationBar({ step, mode, activeScanIndex }) {
  const isWalkthrough = mode === 'walkthrough';

  const getExplanationText = () => {
    if (isWalkthrough) {
      switch (step) {
        case 1:
          return "First Render: React evaluates the JSX components, builds the initial Virtual DOM tree (lightweight Javascript memory object), and executes a complete paint onto the browser's Real DOM.";
        case 2:
          return "State Change (setState): Clicking 'Increase Count' triggers a state update. React immediately builds a new, updated Virtual DOM snapshot representing the target state. Critically, the browser's Real DOM is NOT touched yet.";
        case 3:
          return "Reconciliation / Diffing: React Fiber compares the old Virtual DOM snapshot against the new Virtual DOM snapshot node-by-node. It flags exactly which components have changed properties, props or inner values.";
        case 4:
          return "Surgical DOM Patch: React applies a surgical update (patch) directly to the specific DOM element. The other sibling nodes do not re-render. This keeps application performance lightning-fast.";
        default:
          return "";
      }
    } else {
      // Manual Mode
      switch (step) {
        case 1:
          return "Playground ready: Enter custom old vs new text states above, then click 'Run Reconciliation' to kickstart the diff walk.";
        case 2:
          return "State update registered: A new memory representation is created for your custom component.";
        case 3:
          return "Diff Walk: React Fiber is traversing the component nodes. Comparing <Container> and individual child nodes to locate any changes.";
        case 4:
          return "Surgical Patch: Only the modified text element receives the update. Look at the element inspector to see the flash!";
        default:
          return "Playground ready: Enter custom old vs new text states above, then click 'Run Reconciliation' to kickstart the diff walk.";
      }
    }
  };

  return (
    <div className="explanation-bar">
      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
        <HelpCircle size={20} style={{ color: 'var(--accent-blue)', flexShrink: 0, marginTop: '2px' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
          <span style={{ fontWeight: 600, color: 'var(--text-light)', fontSize: '15px' }}>
            {isWalkthrough ? `Step ${step} Explanation` : "Playground Explanation"}
          </span>
          <p style={{ color: 'var(--text-primary)' }}>
            {getExplanationText()}
          </p>

          {isWalkthrough && step === 3 && (
            <div className="flowchart-container">
              <div className={`flowchart-step ${activeScanIndex === 0 ? 'active' : ''}`}>
                1. Inspect &lt;App&gt; (Same)
              </div>
              <span className="flowchart-arrow">→</span>
              <div className={`flowchart-step ${activeScanIndex === 1 ? 'active' : ''}`}>
                2. Inspect &lt;div&gt; (Same)
              </div>
              <span className="flowchart-arrow">→</span>
              <div className={`flowchart-step ${activeScanIndex === 2 ? 'active' : ''}`}>
                3. Inspect &lt;h1&gt; (CHANGED ⭐)
              </div>
              <span className="flowchart-arrow">→</span>
              <div className={`flowchart-step ${activeScanIndex === 3 ? 'active' : ''}`}>
                4. Inspect &lt;button&gt; (Same)
              </div>
            </div>
          )}

          {!isWalkthrough && step === 3 && (
            <div className="flowchart-container">
              <div className={`flowchart-step ${activeScanIndex === 0 ? 'active' : ''}`}>
                1. Check &lt;Container&gt;
              </div>
              <span className="flowchart-arrow">→</span>
              <div className={`flowchart-step ${activeScanIndex === 1 ? 'active' : ''}`}>
                2. Check First Child
              </div>
              <span className="flowchart-arrow">→</span>
              <div className={`flowchart-step ${activeScanIndex === 2 ? 'active' : ''}`}>
                3. Check Second Child
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
