import { Heart, MessageCircle, Share2, Music, MapPin, User as UserIcon } from 'lucide-react';
import { useState } from 'react';

interface VideoPost {
  id: string;
  creator: {
    name: string;
    username: string;
    avatar: string;
  };
  caption: string;
  location: string;
  sound: string;
  likes: string;
  comments: number;
  shares: number;
  hashtags: string[];
}

const mockPosts: VideoPost[] = [
  {
    id: '1',
    creator: {
      name: 'Nurul Aisyah',
      username: '@nurulaisyah',
      avatar: '',
    },
    caption: 'Trying Nasi Lemak from 5 different states! Which one is your favorite?',
    location: 'Kuala Lumpur, Malaysia',
    sound: 'Original Sound - Nurul Aisyah',
    likes: '12.5K',
    comments: 234,
    shares: 89,
    hashtags: ['#MalaysianFood', '#NasiLemak', '#FoodReview'],
  },
  {
    id: '2',
    creator: {
      name: 'Ahmad Faisal',
      username: '@ahmadfaisal',
      avatar: '',
    },
    caption: 'Hidden waterfall in Pahang 🏞️ Save this for your next adventure!',
    location: 'Pahang, Malaysia',
    sound: 'Tropical Vibes - DJ Malaya',
    likes: '8.9K',
    comments: 156,
    shares: 234,
    hashtags: ['#VisitMalaysia', '#HiddenGems', '#Travel'],
  },
];

export function HomeFeed() {
  const [activeTab, setActiveTab] = useState<'following' | 'foryou'>('foryou');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const toggleLike = (postId: string) => {
    setLikedPosts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  return (
    <div className="h-full bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setActiveTab('following')}
                className={`pb-1 transition-colors ${
                  activeTab === 'following'
                    ? 'text-foreground border-b-2 border-primary'
                    : 'text-muted-foreground'
                }`}
              >
                Following
              </button>
              <button
                onClick={() => setActiveTab('foryou')}
                className={`pb-1 transition-colors ${
                  activeTab === 'foryou'
                    ? 'text-foreground border-b-2 border-primary'
                    : 'text-muted-foreground'
                }`}
              >
                For You
              </button>
            </div>
            <button className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
              <UserIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* "wr Local" Badge */}
      <div className="fixed top-20 right-4 z-40">
        <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm">
          wr Local
        </div>
      </div>

      {/* Video Feed */}
      <div className="pt-20 pb-20 max-w-md mx-auto">
        {mockPosts.map((post, index) => (
          <div
            key={post.id}
            className="relative h-[calc(100vh-10rem)] mb-4 mx-2 rounded-2xl overflow-hidden bg-white shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${
                index % 2 === 0 ? '#d0f4ea, #a7f3d0' : '#bfdbfe, #93c5fd'
              })`,
            }}
          >
            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-end">
              <div className="w-full p-4 pb-6 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
                {/* Creator Info */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                    <UserIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white">{post.creator.name}</div>
                    <div className="text-white/80 text-sm">{post.creator.username}</div>
                  </div>
                  <button className="bg-primary text-primary-foreground px-6 py-1.5 rounded-full text-sm">
                    Follow
                  </button>
                </div>

                {/* Caption */}
                <p className="text-white mb-2">{post.caption}</p>
                <p className="text-white text-sm">
                  {post.hashtags.map((tag) => (
                    <span key={tag} className="mr-2">
                      {tag}
                    </span>
                  ))}
                </p>

                {/* Location */}
                <div className="flex items-center gap-1 text-white/90 text-sm mt-2">
                  <MapPin className="w-4 h-4" />
                  <span>{post.location}</span>
                </div>

                {/* Sound */}
                <div className="flex items-center gap-2 text-white/90 text-sm mt-2">
                  <Music className="w-4 h-4" />
                  <div className="flex-1 overflow-hidden">
                    <div className="whitespace-nowrap animate-marquee">{post.sound}</div>
                  </div>
                </div>
              </div>

              {/* Interaction Buttons */}
              <div className="absolute right-4 bottom-24 flex flex-col gap-4">
                <button
                  onClick={() => toggleLike(post.id)}
                  className="flex flex-col items-center gap-1"
                >
                  <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                    <Heart
                      className={`w-6 h-6 ${
                        likedPosts.has(post.id)
                          ? 'fill-red-500 text-red-500'
                          : 'text-gray-700'
                      }`}
                    />
                  </div>
                  <span className="text-white text-xs">{post.likes}</span>
                </button>

                <button className="flex flex-col items-center gap-1">
                  <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-gray-700" />
                  </div>
                  <span className="text-white text-xs">{post.comments}</span>
                </button>

                <button className="flex flex-col items-center gap-1">
                  <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                    <Share2 className="w-6 h-6 text-gray-700" />
                  </div>
                  <span className="text-white text-xs">{post.shares}</span>
                </button>
              </div>
            </div>

            {/* Swipe Up Indicator */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="w-12 h-1 bg-white/50 rounded-full mb-1" />
              <span className="text-white/70 text-xs">Swipe up</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
