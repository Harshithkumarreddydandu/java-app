import { Video, Image, Sparkles, Type } from 'lucide-react';

interface CreatorTool {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const creatorTools: CreatorTool[] = [
  {
    id: 'ar-filters',
    name: 'AR Filters',
    description: 'Add Malaysian-themed filters',
    icon: <Sparkles className="w-6 h-6" />,
    color: 'bg-gradient-to-br from-emerald-400 to-teal-500',
  },
  {
    id: 'captions',
    name: 'One-Tap Captions',
    description: 'Auto-generate captions in BM/EN',
    icon: <Type className="w-6 h-6" />,
    color: 'bg-gradient-to-br from-teal-400 to-cyan-500',
  },
];

export function Create() {
  return (
    <div className="h-full bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 pt-16 pb-20 overflow-y-auto">
      <div className="max-w-md mx-auto px-4 pt-8">
        {/* Header */}
        <div className="mb-2">
          <h1 className="text-primary">Create</h1>
          <p className="text-muted-foreground mt-2">
            Share your local moments with the world wr
          </p>
        </div>

        {/* Upload Options */}
        <div className="space-y-3 mb-8 mt-8">
          <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-6 rounded-2xl flex items-center justify-center gap-3 hover:shadow-lg transition-all hover:scale-[1.02]">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Video className="w-6 h-6" />
            </div>
            <span className="text-lg">Record Video</span>
          </button>

          <button className="w-full bg-white border-2 border-primary/20 text-foreground p-5 rounded-2xl flex items-center justify-center gap-3 hover:shadow-md transition-all hover:scale-[1.02]">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Image className="w-5 h-5 text-primary" />
            </div>
            <span>Upload from Gallery</span>
          </button>
        </div>

        {/* Creator Tools */}
        <div>
          <h2 className="mb-4">Creator Tools</h2>
          <div className="space-y-3">
            {creatorTools.map((tool) => (
              <button
                key={tool.id}
                className="w-full bg-white border border-border rounded-2xl p-5 hover:shadow-md transition-all hover:scale-[1.02]"
              >
                <div className="flex items-start gap-4">
                  <div className={`${tool.color} w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                    {tool.icon}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-foreground mb-1">{tool.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {tool.description}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-gradient-to-r from-emerald-100 to-teal-100 border border-primary/20 rounded-2xl p-5">
          <h3 className="text-primary mb-3">Tips for Going Viral 🔥</h3>
          <ul className="space-y-2 text-sm text-foreground/80">
            <li className="flex items-start gap-2">
              <span className="text-primary flex-shrink-0">•</span>
              <span>Use trending Malaysian sounds and hashtags</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary flex-shrink-0">•</span>
              <span>Show authentic local moments and culture</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary flex-shrink-0">•</span>
              <span>Post during peak hours (7-9 PM MYT)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary flex-shrink-0">•</span>
              <span>Engage with your community in comments</span>
            </li>
          </ul>
        </div>

        {/* Creator Fund CTA */}
        <div className="mt-6 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl p-5">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="mb-2">Join Creator Fund</h3>
              <p className="text-sm text-white/90">
                Monetize your content and earn from your creativity
              </p>
            </div>
          </div>
          <button className="w-full bg-white text-primary py-3 rounded-xl hover:bg-white/90 transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
