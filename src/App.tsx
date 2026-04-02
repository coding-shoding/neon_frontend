import { useState } from 'react';
import Layout from './Layout';
import Swap from './Swap';
import Market from './Market';
import Portfolio from './Portfolio';
import History from './History';
import Watchlist from './Watchlist';
import Auth from './Auth';

export default function App() {
  const [activeTab, setActiveTab] = useState('swap');

  const renderContent = () => {
    switch (activeTab) {
      case 'swap':
        return <Swap />;
      case 'market':
        return <Market />;
      case 'portfolio':
        return <Portfolio />;
      case 'history':
        return <History />;
      case 'watchlist':
        return <Watchlist />;
      case 'auth':
        return <Auth />;
      default:
        return <Swap />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
      
      {/* Quick access to Auth screen for demo purposes */}
      <div className="fixed bottom-12 right-6 z-50">
        <button 
          onClick={() => setActiveTab('auth')}
          className="bg-surface-high border border-outline p-3 rounded-full shadow-xl hover:border-primary transition-all text-slate-400 hover:text-primary"
          title="Login / Security Screen"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </button>
      </div>
    </Layout>
  );
}
