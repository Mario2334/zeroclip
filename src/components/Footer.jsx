import React from 'react';
import { Cloud, CheckCircle2 } from 'lucide-react';

const Footer = ({ lastSynced }) => {
  return (
    <footer className="footer glass-panel">
      <div className="sync-status">
        <Cloud size={12} className="text-tertiary mr-2" />
        <span className="text-secondary text-xs">Synced</span>
        <span className="divider">•</span>
        <span className="text-tertiary text-xs">{lastSynced || 'Just now'}</span>
      </div>

      <div className="app-version text-xs text-tertiary">
        v0.1.0
      </div>

      <style>{`
        .footer {
          padding: 0 var(--spacing-lg);
          border-top: 1px solid var(--border-subtle);
          background: rgba(255, 255, 255, 0.02);
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 36px;
          flex-shrink: 0;
        }
        
        .sync-status {
            display: flex;
            align-items: center;
        }
        
        .mr-2 { margin-right: 6px; }
        
        .divider {
            margin: 0 6px;
            color: var(--text-tertiary);
            font-size: 10px;
        }
      `}</style>
    </footer>
  );
};

export default Footer;

