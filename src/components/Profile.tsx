import { Settings, Share2, Grid, Heart, Bookmark, DollarSign, TrendingUp, Users, Eye, User as UserIcon } from 'lucide-react';
import { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const tabs: Tab[] = [
  { id: 'posts', label: 'Posts', icon: <Grid className="w-5 h-5" /> },
  { id: 'likes', label: 'Likes', icon: <Heart className="w-5 h-5" /> },
  { id: 'saved', label: 'Saved', icon: <Bookmark className="w-5 h-5" /> },
];

const mockVideos = Array.from({ length: 12 }, (_, i) => ({
  id: `video-${i}`,
  thumbnail: '',
  views: `${Math.floor(Math.random() * 100)}K`,
}));

export function Profile() {
  const [activeTab, setActiveTab] = useState('posts');

  return (
    <div className="h-full bg-white pt-16 pb-20 overflow-y-auto">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-border">
          <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
            <h1>Profile</h1>
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 pt-20">
          {/* Profile Info */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mb-4 shadow-lg">
              <UserIcon className="w-12 h-12 text-white" />
            </div>
            <h2 className="mb-1">Nurul Aisyah</h2>
            <p className="text-muted-foreground mb-4">@nurulaisyah</p>

            {/* Stats */}
            <div className="flex items-center gap-8 mb-6">
              <div className="text-center">
                <div className="text-foreground">127</div>
                <div className="text-sm text-muted-foreground">Posts</div>
              </div>
              <div className="text-center">
                <div className="text-foreground">125K</div>
                <div className="text-sm text-muted-foreground">Followers</div>
              </div>
              <div className="text-center">
                <div className="text-foreground">892</div>
                <div className="text-sm text-muted-foreground">Following</div>
              </div>
            </div>

            {/* Bio */}
            <p className="text-center text-sm mb-4 text-foreground/80">
              🍜 Malaysian Food Enthusiast<br />
              📍 KL | Sharing local flavors<br />
              ✨ #MalaysianFood Creator
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3 w-full">
              <button className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl hover:bg-primary/90 transition-colors">
                Edit Profile
              </button>
              <button className="flex-1 bg-muted text-foreground py-3 rounded-xl hover:bg-muted/80 transition-colors">
                Share Profile
              </button>
            </div>
          </div>

          {/* Creator Stats Card */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-primary/20 rounded-2xl p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-primary">Creator Analytics</h3>
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                  <Eye className="w-4 h-4" />
                  <span>Views</span>
                </div>
                <div className="text-foreground">2.3M</div>
                <div className="text-xs text-emerald-600">+12% this week</div>
              </div>
              <div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                  <Heart className="w-4 h-4" />
                  <span>Likes</span>
                </div>
                <div className="text-foreground">456K</div>
                <div className="text-xs text-emerald-600">+8% this week</div>
              </div>
              <div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                  <Users className="w-4 h-4" />
                  <span>Growth</span>
                </div>
                <div className="text-foreground">+2.3K</div>
                <div className="text-xs text-emerald-600">New followers</div>
              </div>
            </div>
          </div>

          {/* Monetization Card */}
          <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-2xl p-5 mb-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5" />
                  <h3>Earnings This Month</h3>
                </div>
                <div className="text-3xl mb-1">RM 1,247</div>
                <p className="text-sm text-white/80">From Creator Fund & Tips</p>
              </div>
            </div>
            <button className="w-full bg-white text-primary py-3 rounded-xl hover:bg-white/90 transition-colors mt-3">
              View Details
            </button>
          </div>

          {/* Tabs */}
          <div className="flex items-center border-b border-border mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground'
                }`}
              >
                {tab.icon}
                <span className="text-sm">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-3 gap-1 pb-4">
            {mockVideos.map((video, index) => (
              <div
                key={video.id}
                className="aspect-[9/16] rounded-lg overflow-hidden relative bg-gradient-to-br from-emerald-200 to-teal-200 hover:opacity-90 transition-opacity cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, ${
                    index % 3 === 0
                      ? '#d0f4ea, #a7f3d0'
                      : index % 3 === 1
                      ? '#bfdbfe, #93c5fd'
                      : '#c7d2fe, #a5b4fc'
                  })`,
                }}
              >
                <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white text-xs">
                  <Eye className="w-3 h-3" />
                  <span>{video.views}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
