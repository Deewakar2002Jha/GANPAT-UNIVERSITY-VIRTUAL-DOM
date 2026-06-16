import React from 'react';
import { motion } from 'framer-motion';

export default function ArrowConnector({ active, label }) {
  return (
    <div className="arrow-connector-wrapper" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: '40px',
      alignSelf: 'center',
      gap: '8px',
      margin: '12px'
    }}>
      {label && (
        <span style={{
          fontSize: '10px',
          color: active ? 'var(--accent-blue)' : 'var(--text-muted)',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          textAlign: 'center',
          transition: 'color 0.3s'
        }}>
          {label}
        </span>
      )}
      
      {/* Responsive Arrow SVG: Shows right arrow on desktop, down arrow on mobile */}
      <svg 
        viewBox="0 0 100 40" 
        style={{
          width: '60px',
          height: '24px',
          overflow: 'visible'
        }}
      >
        <defs>
          <marker
            id="arrowhead-active"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L6,3 Z" fill="var(--accent-blue)" />
          </marker>
          <marker
            id="arrowhead-inactive"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L6,3 Z" fill="var(--border)" />
          </marker>
        </defs>
        
        {/* Inactive background arrow path */}
        <path
          d="M 10 20 L 85 20"
          fill="none"
          stroke="var(--border)"
          strokeWidth="3"
          markerEnd="url(#arrowhead-inactive)"
        />
        
        {/* Active animated arrow path */}
        {active && (
          <motion.path
            d="M 10 20 L 85 20"
            fill="none"
            stroke="var(--accent-blue)"
            strokeWidth="3"
            markerEnd="url(#arrowhead-active)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        )}
      </svg>
    </div>
  );
}
