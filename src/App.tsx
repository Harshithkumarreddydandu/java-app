import { useState } from 'react';
import { HomeFeed } from './components/HomeFeed';
import { Discover } from './components/Discover';
import { Create } from './components/Create';
import { Profile } from './components/Profile';
import { BottomNav } from './components/BottomNav';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeFeed />;
      case 'discover':
        return <Discover />;
      case 'create':
        return <Create />;
      case 'profile':
        return <Profile />;
      default:
        return <HomeFeed />;
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      {/* Mobile Frame */}
      <div className="w-full max-w-md h-full bg-white shadow-2xl overflow-hidden relative">
        {/* Screen Content */}
        <div className="h-full overflow-hidden">
          {renderScreen()}
        </div>

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
