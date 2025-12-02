import React from 'react';
import { X, Shield, HardDrive, Zap, Keyboard, RefreshCw, Key, Trash2 } from 'lucide-react';

const Toggle = ({ checked, onChange }) => (
  <label className="toggle-switch">
    <input type="checkbox" checked={checked} onChange={onChange} />
    <span className="slider round"></span>
    <style>{`
      .toggle-switch {
        position: relative;
        display: inline-block;
        width: 40px;
        height: 22px;
      }
      .toggle-switch input {
        opacity: 0;
        width: 0;
        height: 0;
      }
      .slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(255, 255, 255, 0.1);
        transition: .4s;
        border-radius: 34px;
        border: 1px solid var(--border-subtle);
      }
      .slider:before {
        position: absolute;
        content: "";
        height: 16px;
        width: 16px;
        left: 3px;
        bottom: 2px;
        background-color: white;
        transition: .4s;
        border-radius: 50%;
      }
      input:checked + .slider {
        background-color: var(--accent-primary);
        border-color: var(--accent-primary);
      }
      input:checked + .slider:before {
        transform: translateX(16px);
      }
    `}</style>
  </label>
);

const Settings = ({ onClose, settings }) => {
  return (
    <div className="settings-overlay glass-panel">
      <div className="settings-header">
        <h2 className="text-lg font-semibold flex-center">
          <SettingsIcon size={20} className="mr-2" />
          Settings
        </h2>
        <button className="close-btn hover-scale" onClick={onClose}>
          <X size={20} />
        </button>
      </div>

      <div className="settings-content custom-scrollbar">
        <section className="settings-section">
          <h3 className="section-title text-xs text-secondary uppercase flex-center">
            <Zap size={14} className="mr-2" /> General
          </h3>
          <div className="setting-item">
            <span className="text-sm">Launch at Login</span>
            <Toggle checked={settings.launchAtLogin} onChange={() => { }} />
          </div>
          <div className="setting-item">
            <span className="text-sm">Global Shortcut</span>
            <button className="shortcut-btn text-xs flex-center">
              <Keyboard size={12} className="mr-1" />
              {settings.globalShortcut}
            </button>
          </div>
        </section>

        <section className="settings-section">
          <h3 className="section-title text-xs text-secondary uppercase flex-center">
            <Shield size={14} className="mr-2" /> Encryption
          </h3>
          <div className="setting-item">
            <span className="text-sm">Master Key</span>
            <button className="btn-secondary text-xs flex-center">
              <RefreshCw size={12} className="mr-1" /> Regenerate
            </button>
          </div>
          <div className="setting-item">
            <span className="text-sm">Private Key</span>
            <button className="btn-secondary text-xs flex-center">
              <Key size={12} className="mr-1" /> Export
            </button>
          </div>
        </section>

        <section className="settings-section">
          <h3 className="section-title text-xs text-secondary uppercase flex-center">
            <HardDrive size={14} className="mr-2" /> Storage
          </h3>
          <div className="setting-item">
            <span className="text-sm">Local History</span>
            <button className="btn-danger text-xs flex-center">
              <Trash2 size={12} className="mr-1" /> Clear Database
            </button>
          </div>
          <div className="setting-item">
            <span className="text-sm">Cache Limit</span>
            <select className="select-input text-xs">
              <option>500 MB</option>
              <option>1 GB</option>
              <option>5 GB</option>
            </select>
          </div>
        </section>
      </div>

      <style>{`
        .settings-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 15, 17, 0.95);
          backdrop-filter: blur(20px);
          z-index: 100;
          display: flex;
          flex-direction: column;
          animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .settings-header {
          padding: var(--spacing-lg);
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-subtle);
        }

        .close-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          transition: all 0.2s;
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
        }

        .settings-content {
          padding: var(--spacing-lg);
          overflow-y: auto;
          flex: 1;
        }

        .settings-section {
          margin-bottom: var(--spacing-xl);
          background: rgba(255, 255, 255, 0.02);
          border-radius: var(--radius-lg);
          padding: var(--spacing-md);
          border: 1px solid var(--border-subtle);
        }

        .section-title {
          margin-bottom: var(--spacing-md);
          font-weight: 600;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          color: var(--accent-primary);
        }

        .setting-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--spacing-sm) 0;
          border-bottom: 1px solid var(--border-subtle);
        }

        .setting-item:last-child {
          border-bottom: none;
        }

        .shortcut-btn {
          background: rgba(0, 0, 0, 0.3);
          padding: 6px 10px;
          border-radius: 6px;
          border: 1px solid var(--border-subtle);
          font-family: monospace;
          color: var(--accent-warning);
        }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          padding: 6px 12px;
          border-radius: 6px;
          color: var(--text-primary);
          transition: all 0.2s;
        }
        
        .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.1);
            border-color: var(--text-secondary);
        }

        .btn-danger {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          padding: 6px 12px;
          border-radius: 6px;
          color: var(--accent-danger);
          transition: all 0.2s;
        }
        
        .btn-danger:hover {
            background: rgba(239, 68, 68, 0.2);
            border-color: var(--accent-danger);
        }

        .select-input {
          background: rgba(0, 0, 0, 0.3);
          color: var(--text-primary);
          border: 1px solid var(--border-subtle);
          padding: 6px;
          border-radius: 6px;
          outline: none;
        }
        
        .mr-2 { margin-right: 8px; }
        .mr-1 { margin-right: 4px; }
      `}</style>
    </div>
  );
};

// Helper for the header icon since we can't import Settings recursively easily without renaming
const SettingsIcon = ({ size, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.39a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

export default Settings;

