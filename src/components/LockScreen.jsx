import React from 'react';

const LockScreen = ({ onUnlock }) => {
    return (
        <div className="lock-overlay">
            <div className="lock-content">
                <div className="lock-icon">🔒</div>
                <h2 className="text-md font-bold mb-2">ZeroClip Locked</h2>
                <p className="text-xs text-secondary mb-6 text-center">
                    Touch ID or Windows Hello required to view history.
                </p>
                <button className="unlock-btn" onClick={onUnlock}>
                    Unlock
                </button>
            </div>

            <style>{`
        .lock-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(30, 30, 30, 0.98);
          backdrop-filter: blur(20px);
          z-index: 300;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lock-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 200px;
        }

        .lock-icon {
          font-size: 32px;
          margin-bottom: var(--spacing-md);
          color: var(--accent-primary);
        }

        .unlock-btn {
          background: var(--bg-card);
          border: 1px solid var(--accent-primary);
          color: var(--accent-primary);
          padding: 8px 24px;
          border-radius: 20px;
          font-size: var(--font-size-sm);
          transition: all 0.2s;
        }

        .unlock-btn:hover {
          background: var(--accent-primary);
          color: white;
        }
      `}</style>
        </div>
    );
};

export default LockScreen;
