import React, { useState } from 'react';
import {
  Smartphone, Laptop, Monitor,
  Image as ImageIcon, FileText, Copy, Pin, Trash2,
  ExternalLink, Code, Palette, Type
} from 'lucide-react';

const ClipboardItem = ({ item, onDelete, onCopy, onPin }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getSourceIcon = (source) => {
    switch (source) {
      case 'mobile': return <Smartphone size={14} />;
      case 'laptop': return <Laptop size={14} />;
      case 'desktop': return <Monitor size={14} />;
      default: return <Monitor size={14} />;
    }
  };

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const diff = (now - date) / 1000; // seconds

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const renderContent = () => {
    switch (item.type) {
      case 'image':
        return (
          <div className="content-image">
            {item.preview ? (
              <img src={item.preview} alt="Clipboard Image" />
            ) : (
              <div className="placeholder-image">
                <ImageIcon size={24} className="text-tertiary" />
                <span className="text-xs text-secondary mt-2">Click to download</span>
              </div>
            )}
            <div className="image-meta glass-panel">
              <span className="badge">{item.metadata.size}</span>
              {item.metadata.width && <span className="badge">{item.metadata.width}x{item.metadata.height}</span>}
            </div>
          </div>
        );
      case 'file':
        return (
          <div className="content-file glass-panel">
            <div className="file-icon-wrapper">
              <FileText size={20} />
            </div>
            <div className="file-info">
              <div className="file-name text-md font-medium">{item.content}</div>
              <div className="file-size text-xs text-secondary">{item.metadata.size}</div>
            </div>
          </div>
        );
      case 'color':
        return (
          <div className="content-color">
            <div className="color-swatch-wrapper">
              <div className="color-swatch" style={{ backgroundColor: item.metadata.hex }}></div>
            </div>
            <div className="color-info">
              <span className="color-hex text-md font-mono">{item.metadata.hex}</span>
              <Palette size={14} className="text-tertiary ml-2" />
            </div>
          </div>
        );
      case 'code':
        return (
          <div className="content-code">
            <div className="code-header">
              <Code size={12} className="text-secondary mr-1" />
              <span className="text-xs text-secondary">{item.metadata.language || 'Code'}</span>
            </div>
            <pre className="code-block text-xs custom-scrollbar">{item.content}</pre>
            <div className="smart-actions">
              <button className="action-badge">Prettify</button>
            </div>
          </div>
        );
      default: // text
        return (
          <div className="content-text">
            <p className="text-preview text-sm">{item.preview}</p>
            {item.metadata?.isUrl && (
              <div className="smart-actions">
                <button className="action-badge url">
                  <ExternalLink size={10} className="mr-1" />
                  Open URL
                </button>
              </div>
            )}
            {item.metadata?.language && item.metadata.language !== 'en' && (
              <div className="smart-actions">
                <button className="action-badge">Translate</button>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div
      className="clipboard-item glass-panel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onCopy(item)}
    >
      <div className="item-sidebar">
        <span className="source-icon" title={`From ${item.source}`}>
          {getSourceIcon(item.source)}
        </span>
        <div className="vertical-line"></div>
      </div>

      <div className="item-main">
        {renderContent()}
        <div className="item-footer flex-between">
          <span className="timestamp text-xs text-tertiary">{formatTime(item.timestamp)}</span>
        </div>
      </div>

      <div className={`item-actions ${isHovered ? 'visible' : ''}`}>
        <button className="action-btn" onClick={(e) => { e.stopPropagation(); onCopy(item); }} title="Copy">
          <Copy size={14} />
        </button>
        <button className="action-btn" onClick={(e) => { e.stopPropagation(); onPin(item); }} title="Pin">
          <Pin size={14} />
        </button>
        <button className="action-btn delete" onClick={(e) => { e.stopPropagation(); onDelete(item.id); }} title="Delete">
          <Trash2 size={14} />
        </button>
      </div>

      <style>{`
        .clipboard-item {
          display: flex;
          padding: var(--spacing-md);
          position: relative;
          transition: all var(--transition-fast);
          cursor: default;
          border-radius: var(--radius-md);
          border: 1px solid transparent;
          background: rgba(255, 255, 255, 0.03);
        }

        .clipboard-item:hover {
          background: var(--bg-card-hover);
          border-color: var(--border-highlight);
          transform: translateY(-1px);
          box-shadow: var(--shadow-md);
        }

        .item-sidebar {
          margin-right: var(--spacing-md);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: 2px;
          width: 20px;
        }

        .source-icon {
          color: var(--text-tertiary);
          margin-bottom: var(--spacing-sm);
        }
        
        .vertical-line {
            width: 1px;
            flex: 1;
            background: linear-gradient(to bottom, var(--border-subtle), transparent);
            margin-top: 4px;
        }

        .item-main {
          flex: 1;
          min-width: 0;
        }

        .content-text .text-preview {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          line-height: 1.5;
          color: var(--text-primary);
        }

        .content-code .code-header {
            display: flex;
            align-items: center;
            margin-bottom: 4px;
        }

        .content-code .code-block {
          background: rgba(0, 0, 0, 0.3);
          padding: var(--spacing-sm);
          border-radius: var(--radius-sm);
          font-family: 'JetBrains Mono', monospace;
          color: var(--accent-success);
          overflow-x: auto;
          white-space: pre;
          max-height: 100px;
          border: 1px solid var(--border-subtle);
        }

        .content-image {
          position: relative;
          border-radius: var(--radius-md);
          overflow: hidden;
          background: rgba(0, 0, 0, 0.2);
          max-height: 140px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-subtle);
        }

        .content-image img {
          max-width: 100%;
          max-height: 140px;
          object-fit: contain;
        }

        .placeholder-image {
          padding: var(--spacing-lg);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .image-meta {
          position: absolute;
          bottom: 6px;
          right: 6px;
          display: flex;
          gap: 4px;
          padding: 2px 4px;
          border-radius: var(--radius-sm);
        }

        .badge {
          color: var(--text-secondary);
          font-size: 10px;
          font-weight: 500;
        }

        .content-file {
          display: flex;
          align-items: center;
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.05);
        }

        .file-icon-wrapper {
          color: var(--accent-primary);
          margin-right: var(--spacing-md);
          padding: 8px;
          background: rgba(59, 130, 246, 0.1);
          border-radius: var(--radius-sm);
        }

        .content-color {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-sm);
          background: rgba(0, 0, 0, 0.2);
          border-radius: var(--radius-md);
        }

        .color-swatch-wrapper {
            padding: 2px;
            border: 1px solid var(--border-subtle);
            border-radius: 6px;
        }

        .color-swatch {
          width: 32px;
          height: 32px;
          border-radius: 4px;
        }
        
        .color-info {
            display: flex;
            align-items: center;
        }

        .smart-actions {
          margin-top: var(--spacing-sm);
          display: flex;
          gap: var(--spacing-sm);
        }

        .action-badge {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          font-size: 11px;
          padding: 4px 10px;
          border-radius: 12px;
          transition: var(--transition-fast);
          display: flex;
          align-items: center;
        }

        .action-badge:hover {
          background: var(--bg-card-hover);
          color: var(--text-primary);
          border-color: var(--accent-primary);
        }
        
        .action-badge.url {
           color: var(--accent-primary);
           border-color: rgba(59, 130, 246, 0.3);
           background: rgba(59, 130, 246, 0.1);
        }
        
        .action-badge.url:hover {
            background: rgba(59, 130, 246, 0.2);
        }

        .item-footer {
          margin-top: var(--spacing-xs);
        }

        .item-actions {
          position: absolute;
          top: var(--spacing-sm);
          right: var(--spacing-sm);
          display: flex;
          gap: var(--spacing-xs);
          opacity: 0;
          transform: translateX(10px);
          transition: all var(--transition-fast);
        }

        .item-actions.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .action-btn {
          width: 30px;
          height: 30px;
          border-radius: var(--radius-md);
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          backdrop-filter: blur(4px);
        }

        .action-btn:hover {
          background: var(--bg-card-hover);
          color: var(--text-primary);
          border-color: var(--border-highlight);
          transform: scale(1.05);
        }

        .action-btn.delete:hover {
          background: rgba(239, 68, 68, 0.1);
          border-color: var(--accent-danger);
          color: var(--accent-danger);
        }
        
        .mr-1 { margin-right: 4px; }
        .ml-2 { margin-left: 8px; }
        .mt-2 { margin-top: 8px; }
        .font-mono { font-family: monospace; }
      `}</style>
    </div>
  );
};

export default ClipboardItem;

