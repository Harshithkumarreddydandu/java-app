import { Search, TrendingUp, Plane, Utensils, Music, ChevronRight, Sparkles, User as UserIcon } from 'lucide-react';
import { useState } from 'react';

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
}

interface TrendingHashtag {
  id: string;
  rank: number;
  hashtag: string;
  posts: string;
}

interface FeaturedCreator {
  id: string;
  name: string;
  username: string;
  followers: string;
  category: string;
}

const categories: Category[] = [
  {
    id: 'trending',
    name: 'Trending',
    icon: <TrendingUp className="w-6 h-6" />,
    color: 'bg-gradient-to-br from-emerald-400 to-teal-500',
  },
  {
    id: 'food',
    name: 'Food & Drink',
    icon: <Utensils className="w-6 h-6" />,
    color: 'bg-gradient-to-br from-emerald-400 to-teal-500',
  },
  {
    id: 'travel',
    name: 'Travel',
    icon: <Plane className="w-6 h-6" />,
    color: 'bg-gradient-to-br from-teal-400 to-cyan-500',
  },
  {
    id: 'music',
    name: 'Music',
    icon: <Music className="w-6 h-6" />,
    color: 'bg-gradient-to-br from-emerald-400 to-teal-500',
  },
];

const trendingHashtags: TrendingHashtag[] = [
  { id: '1', rank: 1, hashtag: '#MalaysianFood', posts: '2.5M posts' },
  { id: '2', rank: 2, hashtag: '#VisitMalaysia', posts: '1.8M posts' },
  { id: '3', rank: 3, hashtag: '#KLNightlife', posts: '890K posts' },
  { id: '4', rank: 4, hashtag: '#Penang', posts: '756K posts' },
];

const featuredCreators: FeaturedCreator[] = [
  {
    id: '1',
    name: 'Nurul Aisyah',
    username: '@nurulaisyah',
    followers: '125K followers',
    category: 'Food',
  },
  {
    id: '2',
    name: 'Ahmad Faisal',
    username: '@ahmadfaisal',
    followers: '89K followers',
    category: 'Travel',
  },
  {
    id: '3',
    name: 'Siti Nurhaliza',
    username: '@sitinurhaliza',
    followers: '234K followers',
    category: 'Music',
  },
  {
    id: '4',
    name: 'Hafiz Rahman',
    username: '@hafizrahman',
    followers: '67K followers',
    category: 'Comedy',
  },
];

export function Discover() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="h-full bg-white pt-16 pb-20 overflow-y-auto">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-border">
          <div className="max-w-md mx-auto px-4 py-4">
            <h1 className="text-primary mb-4">Discover</h1>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search creators, content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-input-background rounded-xl border-none outline-none text-sm"
              />
            </div>
          </div>
        </div>

        <div className="px-4 pt-32 space-y-6">
          {/* Categories */}
          <div>
            <h2 className="mb-4">Categories</h2>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`${category.color} text-white p-4 rounded-2xl flex items-center justify-between hover:scale-105 transition-transform`}
                >
                  <div className="flex items-center gap-3">
                    {category.icon}
                    <span>{category.name}</span>
                  </div>
                  <ChevronRight className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Trending Now */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2>Trending Now</h2>
            </div>
            <div className="space-y-2">
              {trendingHashtags.map((item) => (
                <button
                  key={item.id}
                  className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl hover:from-emerald-100 hover:to-teal-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      {item.rank}
                    </div>
                    <div className="text-left">
                      <div className="text-foreground">{item.hashtag}</div>
                      <div className="text-sm text-muted-foreground">{item.posts}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>

          {/* Featured Local Creators */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2>Featured Local Creators</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {featuredCreators.map((creator) => (
                <div
                  key={creator.id}
                  className="bg-gradient-to-br from-white to-emerald-50 border border-border rounded-2xl p-4 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-16 h-16 rounded-full bg-primary mx-auto mb-3 flex items-center justify-center">
                    <UserIcon className="w-8 h-8 text-white" />
                  </div>
                  <div className="mb-1">{creator.name}</div>
                  <div className="text-sm text-muted-foreground mb-1">
                    {creator.username}
                  </div>
                  <div className="text-xs text-muted-foreground mb-3">
                    {creator.followers}
                  </div>
                  <div className="inline-block bg-emerald-100 text-primary px-3 py-1 rounded-full text-xs mb-3">
                    {creator.category}
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-xl text-sm hover:bg-primary/90 transition-colors">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
