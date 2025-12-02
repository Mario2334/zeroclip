import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ClipboardList from './components/ClipboardList';
import Settings from './components/Settings';
import Onboarding from './components/Onboarding';
import LockScreen from './components/LockScreen';
import { mockClipboardItems, mockSettings } from './data/mockData';

function App() {
  // State
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [settings, setSettings] = useState(mockSettings);
  const [view, setView] = useState('onboarding'); // 'main', 'settings', 'onboarding'
  const [isLocked, setIsLocked] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [searchQuery, setSearchQuery] = useState('');

  // Initialize Data
  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setItems(mockClipboardItems);
      setFilteredItems(mockClipboardItems);
    }, 500);
  }, []);

  // Filter Logic
  useEffect(() => {
    if (!searchQuery) {
      setFilteredItems(items);
    } else {
      const lowerQuery = searchQuery.toLowerCase();
      const filtered = items.filter(item =>
        item.content.toLowerCase().includes(lowerQuery) ||
        (item.metadata && JSON.stringify(item.metadata).toLowerCase().includes(lowerQuery))
      );
      setFilteredItems(filtered);
    }
  }, [searchQuery, items]);

  // Handlers
  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleDelete = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCopy = (item) => {
    console.log('Copied:', item.content);
    // In real app: write to clipboard
    // Move to top
    const newItems = items.filter(i => i.id !== item.id);
    setItems([item, ...newItems]);
  };

  const handlePin = (item) => {
    console.log('Pinned:', item.id);
    // Logic to pin item
  };

  const handleOnboardingComplete = () => {
    setView('main');
  };

  const handleUnlock = () => {
    setIsLocked(false);
  };

  return (
    <div className="app-container">
      {/* Overlays */}
      {view === 'onboarding' && <Onboarding onComplete={handleOnboardingComplete} />}
      {view === 'settings' && <Settings onClose={() => setView('main')} settings={settings} />}
      {isLocked && <LockScreen onUnlock={handleUnlock} />}

      {/* Main Layout */}
      <Header
        onSearch={handleSearch}
        onOpenSettings={() => setView('settings')}
        connectionStatus={connectionStatus}
      />

      <main className="main-content">
        <ClipboardList
          items={filteredItems}
          onDelete={handleDelete}
          onCopy={handleCopy}
          onPin={handlePin}
        />
      </main>

      <Footer lastSynced={settings.lastSynced} />

      <style>{`
        .app-container {
          display: flex;
          flex-direction: column;
          height: 100%;
          position: relative;
          background: transparent;
        }

        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          position: relative;
        }
      `}</style>
    </div>
  );
}

export default App;
