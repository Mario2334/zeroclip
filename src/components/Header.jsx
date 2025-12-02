import React from 'react';
import { Search, Settings, Wifi, WifiOff } from 'lucide-react';

const Header = ({ onSearch, onOpenSettings, connectionStatus = 'connected' }) => {
  return (
    <header className="header glass-panel">
      <div className="search-wrapper">
        <Search className="search-icon" size={16} />
        <input
          type="text"
          placeholder="Search clipboard..."
          className="search-input"
          onChange={(e) => onSearch(e.target.value)}
          autoFocus
        />
      </div>

      <div className="header-actions">
        <div
          className={`status-indicator ${connectionStatus}`}
          title={`Status: ${connectionStatus}`}
        >
          {connectionStatus === 'connected' ? (
            <Wifi size={14} />
          ) : (
            <WifiOff size={14} />
          )}
        </div>

        <button
          className="settings-btn hover-scale"
          onClick={onOpenSettings}
          title="Settings"
        >
          <Settings size={18} />
        </button>
      </div>

      <style>{`
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--spacing-md) var(--spacing-lg);
          border-bottom: 1px solid var(--border-subtle);
          background: rgba(255, 255, 255, 0.02);
          flex-shrink: 0;
          height: 60px;
        }

        .search-wrapper {
          position: relative;
          flex: 1;
          margin-right: var(--spacing-lg);
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 10px;
          color: var(--text-tertiary);
          pointer-events: none;
          transition: color var(--transition-fast);
        }

        .search-wrapper:focus-within .search-icon {
          color: var(--accent-primary);
        }

        .search-input {
          padding-left: 36px;
          height: 36px;
          font-size: var(--font-size-sm);
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
        }
        
        .search-input:focus {
          background: rgba(0, 0, 0, 0.4);
          border-color: var(--accent-primary);
          box-shadow: 0 0 0 1px var(--accent-primary);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .status-indicator {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          color: var(--text-tertiary);
          transition: var(--transition-normal);
        }

        .status-indicator.connected {
          color: var(--accent-success);
          background: rgba(16, 185, 129, 0.1);
          border-color: rgba(16, 185, 129, 0.2);
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.2);
        }

        .status-indicator.disconnected {
          color: var(--accent-danger);
          background: rgba(239, 68, 68, 0.1);
          border-color: rgba(239, 68, 68, 0.2);
        }

        .settings-btn {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          background: transparent;
        }

        .settings-btn:hover {
          background: var(--bg-card-hover);
          color: var(--text-primary);
        }
      `}</style>
    </header>
  );
};

export default Header;

