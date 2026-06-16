import React, { useState, useEffect } from 'react';
import { Sparkles, HelpCircle, Code, Layers } from 'lucide-react';
import StatePanel from './components/StatePanel';
import VirtualDOMPanel from './components/VirtualDOMPanel';
import RealDOMPanel from './components/RealDOMPanel';
import ArrowConnector from './components/ArrowConnector';
import StepControls from './components/StepControls';
import ManualMode from './components/ManualMode';
import ExplanationBar from './components/ExplanationBar';

export default function App() {
  const [mode, setMode] = useState('walkthrough'); // walkthrough | manual
  const [step, setStep] = useState(1); // 1: Initial Render, 2: State Change, 3: Reconciliation, 4: DOM Patch
  const [count, setCount] = useState(0);
  
  // Diff walking scanning states
  const [isDiffing, setIsDiffing] = useState(false);
  const [activeScanIndex, setActiveScanIndex] = useState(-1);
  const [triggerFlash, setTriggerFlash] = useState(false);

  // Manual Mode inputs
  const [manualTextOld, setManualTextOld] = useState('React');
  const [manualTextNew, setManualTextNew] = useState('Fiber');
  const [hasTriggeredManualDiff, setHasTriggeredManualDiff] = useState(false);

  // Automatic transition when walkthrough diff finishes
  const runWalkthroughDiff = () => {
    setIsDiffing(true);
    setActiveScanIndex(0);
  };

  useEffect(() => {
    if (!isDiffing) return;

    const scanOrderLength = mode === 'walkthrough' ? 4 : 3;
    const intervalTime = 800; // 800ms per node comparison for clear classroom visualization

    const timer = setInterval(() => {
      setActiveScanIndex(prev => {
        if (prev < scanOrderLength - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setIsDiffing(false);
          setActiveScanIndex(-1);
          setStep(4);
          
          // Trigger browser DOM visual flash
          if (mode === 'walkthrough' || manualTextOld !== manualTextNew) {
            setTriggerFlash(true);
            setTimeout(() => setTriggerFlash(false), 800);
          }
          return -1;
        }
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isDiffing, mode, manualTextOld, manualTextNew]);

  const increaseCount = () => {
    setCount(1);
    setStep(2);
  };

  const resetWalkthrough = () => {
    setCount(0);
    setStep(1);
    setIsDiffing(false);
    setActiveScanIndex(-1);
    setTriggerFlash(false);
  };

  const runManualDiff = () => {
    setHasTriggeredManualDiff(true);
    setStep(3);
    setIsDiffing(true);
    setActiveScanIndex(0);
  };

  const resetManualMode = () => {
    setManualTextOld('React');
    setManualTextNew('Fiber');
    setHasTriggeredManualDiff(false);
    setStep(1);
    setIsDiffing(false);
    setActiveScanIndex(-1);
    setTriggerFlash(false);
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    if (newMode === 'walkthrough') {
      resetWalkthrough();
    } else {
      resetManualMode();
    }
  };

  return (
    <div className="container">
      {/* Premium Header */}
      <header>
        <div className="brand">
          <svg className="react-logo" viewBox="-11.5 -10.23174 23 20.46348" width="30" height="30" fill="none">
            <title>React Logo</title>
            <circle cx="0" cy="0" r="2.05" fill="var(--accent-blue)"/>
            <g stroke="var(--accent-blue)" strokeWidth="1" fill="none">
              <ellipse rx="11" ry="4.2"/>
              <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
              <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
            </g>
          </svg>
          <div>
            <h1>ReactViz</h1>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Virtual DOM & Reconciliation Visualizer</p>
          </div>
          <span className="badge-edu">Unit 1 Demo</span>
        </div>

        {/* Mode Toggles */}
        <div className="mode-toggle">
          <button 
            className={`mode-btn ${mode === 'walkthrough' ? 'active' : ''}`}
            onClick={() => handleModeChange('walkthrough')}
          >
            <Layers size={14} />
            Step Walkthrough
          </button>
          <button 
            className={`mode-btn ${mode === 'manual' ? 'active' : ''}`}
            onClick={() => handleModeChange('manual')}
          >
            <Code size={14} />
            Manual Playground
          </button>
        </div>
      </header>

      {/* Manual Playground Panel (Sticky when mode is manual) */}
      <ManualMode 
        mode={mode}
        manualTextOld={manualTextOld}
        setManualTextOld={setManualTextOld}
        manualTextNew={manualTextNew}
        setManualTextNew={setManualTextNew}
        isDiffing={isDiffing}
        runManualDiff={runManualDiff}
        resetManualMode={resetManualMode}
        hasTriggeredManualDiff={hasTriggeredManualDiff}
        step={step}
      />

      {/* Main 3-Column Dashboard */}
      <main className="dashboard-grid">
        <StatePanel 
          count={count}
          step={step}
          mode={mode}
          manualTextOld={manualTextOld}
          manualTextNew={manualTextNew}
        />
        
        {/* Dynamic Arrow Connector 1 */}
        <ArrowConnector active={step >= 2} label={step === 2 ? "Snapshot" : ""} />

        <VirtualDOMPanel 
          step={step}
          mode={mode}
          manualTextOld={manualTextOld}
          manualTextNew={manualTextNew}
          activeScanIndex={activeScanIndex}
          hasTriggeredManualDiff={hasTriggeredManualDiff}
        />

        {/* Dynamic Arrow Connector 2 */}
        <ArrowConnector active={step === 4} label={step === 4 ? "Patch" : ""} />

        <RealDOMPanel 
          step={step}
          mode={mode}
          manualTextOld={manualTextOld}
          manualTextNew={manualTextNew}
          triggerFlash={triggerFlash}
          increaseCount={increaseCount}
        />
      </main>

      {/* Controls Bar for Preset Walkthrough */}
      <StepControls 
        step={step}
        setStep={setStep}
        mode={mode}
        runWalkthroughDiff={runWalkthroughDiff}
        isDiffing={isDiffing}
        increaseCount={increaseCount}
        resetWalkthrough={resetWalkthrough}
      />

      {/* Bottom pedagogical narrative block */}
      <ExplanationBar 
        step={step}
        mode={mode}
        activeScanIndex={activeScanIndex}
      />
    </div>
  );
}
