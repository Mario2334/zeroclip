import React, { useState } from 'react';
import { ShieldCheck, Key, QrCode, Copy, Printer, Smartphone, Check, ArrowRight } from 'lucide-react';

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const masterKey = "correct-horse-battery-staple-zeroclip-secure"; // Mock key

  return (
    <div className="onboarding-overlay glass-panel">
      {step === 1 && (
        <div className="step-container">
          <div className="icon-circle">
            <ShieldCheck size={48} className="text-accent" />
          </div>
          <h1 className="text-xl font-bold mb-2 mt-4">Welcome to ZeroClip</h1>
          <p className="text-sm text-secondary text-center mb-8 leading-relaxed">
            Your universal clipboard, secured with Zero-Knowledge Encryption.
            We never see your data.
          </p>
          <button className="btn-primary hover-scale" onClick={() => setStep(2)}>
            Get Started <ArrowRight size={16} className="ml-2" />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="step-container">
          <div className="icon-circle small">
            <Key size={24} className="text-accent" />
          </div>
          <h2 className="text-lg font-semibold mb-2 mt-4">Your Master Key</h2>
          <p className="text-xs text-secondary text-center mb-6 leading-relaxed">
            This key encrypts your data. Save it somewhere safe.
            If you lose it, your history is gone forever.
          </p>

          <div className="key-box">
            <code className="text-xs font-mono text-accent">{masterKey}</code>
          </div>

          <div className="actions-row">
            <button className="btn-secondary text-xs flex-center hover-scale">
              <Copy size={12} className="mr-2" /> Copy Key
            </button>
            <button className="btn-secondary text-xs flex-center hover-scale">
              <Printer size={12} className="mr-2" /> Print Kit
            </button>
          </div>

          <button className="btn-primary mt-8 hover-scale" onClick={() => setStep(3)}>
            I've Saved It
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="step-container">
          <div className="icon-circle small">
            <Smartphone size={24} className="text-accent" />
          </div>
          <h2 className="text-lg font-semibold mb-2 mt-4">Pair Mobile Device</h2>
          <div className="qr-box">
            <QrCode size={80} className="text-primary" />
            <span className="text-xs text-secondary mt-2">Scan to Pair</span>
          </div>
          <p className="text-xs text-secondary text-center mb-8 mt-4 leading-relaxed">
            Open ZeroClip on your phone and scan this code to sync.
          </p>
          <button className="btn-primary hover-scale" onClick={onComplete}>
            Finish Setup <Check size={16} className="ml-2" />
          </button>
        </div>
      )}

      <style>{`
        .onboarding-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 15, 17, 0.98);
          backdrop-filter: blur(20px);
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-xl);
        }

        .step-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 320px;
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .icon-circle {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background: rgba(59, 130, 246, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--spacing-md);
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.2);
          border: 1px solid rgba(59, 130, 246, 0.2);
        }
        
        .icon-circle.small {
            width: 64px;
            height: 64px;
        }

        .text-accent {
            color: var(--accent-primary);
        }

        .btn-primary {
          background: var(--accent-primary);
          color: white;
          padding: 12px 24px;
          border-radius: var(--radius-md);
          font-weight: 600;
          font-size: var(--font-size-sm);
          transition: all 0.2s;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }

        .btn-primary:hover {
          background: var(--accent-hover);
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(59, 130, 246, 0.4);
        }

        .key-box {
          background: rgba(0, 0, 0, 0.3);
          padding: var(--spacing-md);
          border-radius: var(--radius-md);
          border: 1px solid var(--border-subtle);
          margin-bottom: var(--spacing-md);
          word-break: break-all;
          text-align: center;
          user-select: text;
          width: 100%;
        }

        .actions-row {
          display: flex;
          gap: var(--spacing-md);
          width: 100%;
        }

        .actions-row button {
          flex: 1;
        }
        
        .btn-secondary {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-subtle);
            padding: 8px 16px;
            border-radius: var(--radius-md);
            color: var(--text-primary);
            transition: all 0.2s;
        }
        
        .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.1);
            border-color: var(--text-secondary);
        }

        .qr-box {
          width: 160px;
          height: 160px;
          background: white;
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: black;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
        }
        
        .leading-relaxed { line-height: 1.6; }
        .mb-8 { margin-bottom: 32px; }
        .mt-4 { margin-top: 16px; }
        .mt-8 { margin-top: 32px; }
        .ml-2 { margin-left: 8px; }
        .mr-2 { margin-right: 8px; }
      `}</style>
    </div>
  );
};

export default Onboarding;

