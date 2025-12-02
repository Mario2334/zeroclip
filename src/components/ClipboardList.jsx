import React from 'react';
import ClipboardItem from './ClipboardItem';
import { Clipboard } from 'lucide-react';

const ClipboardList = ({ items, onDelete, onCopy, onPin }) => {
  if (!items || items.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon-wrapper">
          <Clipboard size={48} strokeWidth={1} />
        </div>
        <h3 className="text-lg font-medium">Clipboard is empty</h3>
        <p className="text-sm text-secondary mt-2">Copy something to see it here.</p>
        <style>{`
          .empty-state {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: var(--spacing-xl);
            color: var(--text-tertiary);
          }
          .empty-icon-wrapper {
            margin-bottom: var(--spacing-lg);
            opacity: 0.3;
            color: var(--text-secondary);
          }
          .mt-2 { margin-top: 8px; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="clipboard-list">
      {items.map(item => (
        <ClipboardItem
          key={item.id}
          item={item}
          onDelete={onDelete}
          onCopy={onCopy}
          onPin={onPin}
        />
      ))}
      <style>{`
        .clipboard-list {
          flex: 1;
          overflow-y: auto;
          scroll-behavior: smooth;
          padding: var(--spacing-md);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }
      `}</style>
    </div>
  );
};

export default ClipboardList;

