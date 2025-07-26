import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  MessageSquare, 
  ThumbsUp, 
  Users, 
  Star, 
  TrendingUp, 
  Clock, 
  Search,
  Plus,
  Eye,
  MessageCircle,
  Award,
  Crown,
  Target
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    level: string;
    reputation: number;
  };
  category: string;
  tags: string[];
  replies: number;
  views: number;
  likes: number;
  createdAt: string;
  isSticky?: boolean;
  isLocked?: boolean;
  hasReward?: boolean;
}

interface User {
  id: string;
  name: string;
  avatar: string;
  level: string;
  reputation: number;
  totalPosts: number;
  helpfulAnswers: number;
  joinedAt: string;
  badges: string[];
}

export default function CommunityPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Fetch community posts
  const { data: postsData } = useQuery({
    queryKey: ['/api/community/posts', selectedCategory, searchQuery],
    queryFn: () => ({
      posts: [
        {
          id: '1',
          title: 'Best Kelly Criterion settings for conservative trading?',
          content: 'I\'ve been using 25% Kelly but wondering if I should be more conservative...',
          author: {
            name: 'TradeWise23',
            avatar: '/avatars/user1.jpg',
            level: 'Expert Trader',
            reputation: 2340
          },
          category: 'strategy',
          tags: ['kelly-criterion', 'risk-management', 'conservative'],
          replies: 15,
          views: 234,
          likes: 28,
          createdAt: '2025-01-25T10:30:00Z',
          hasReward: true
        },
        {
          id: '2',
          title: 'Live betting opportunities vs Pre-match - ROI comparison',
          content: 'Been tracking my stats and live betting seems more profitable...',
          author: {
            name: 'QuickBets',
            avatar: '/avatars/user2.jpg',
            level: 'Advanced Trader',
            reputation: 1890
          },
          category: 'analysis',
          tags: ['live-betting', 'roi', 'statistics'],
          replies: 22,
          views: 456,
          likes: 41,
          createdAt: '2025-01-24T15:45:00Z',
          isSticky: true
        },
        {
          id: '3',
          title: 'New bookmaker API integration - Pinnacle support',
          content: 'Just implemented Pinnacle API, sharing my experience...',
          author: {
            name: 'DevArbi',
            avatar: '/avatars/user3.jpg',
            level: 'Pro Developer',
            reputation: 3120
          },
          category: 'technical',
          tags: ['api', 'pinnacle', 'integration'],
          replies: 8,
          views: 189,
          likes: 17,
          createdAt: '2025-01-24T09:20:00Z'
        },
        {
          id: '4',
          title: 'Tax implications for arbitrage trading in EU',
          content: 'Need advice on declaring arbitrage profits for tax purposes...',
          author: {
            name: 'EUTrader',
            avatar: '/avatars/user4.jpg',
            level: 'Intermediate Trader',
            reputation: 950
          },
          category: 'legal',
          tags: ['tax', 'eu', 'legal'],
          replies: 31,
          views: 678,
          likes: 52,
          createdAt: '2025-01-23T14:10:00Z',
          hasReward: true
        },
        {
          id: '5',
          title: 'Multi-account management best practices',
          content: 'Looking for tips on managing multiple bookmaker accounts efficiently...',
          author: {
            name: 'MultiAccPro',
            avatar: '/avatars/user5.jpg',
            level: 'Expert Trader',
            reputation: 2180
          },
          category: 'tools',
          tags: ['multi-account', 'automation', 'efficiency'],
          replies: 19,
          views: 321,
          likes: 34,
          createdAt: '2025-01-23T11:30:00Z'
        }
      ] as ForumPost[]
    })
  });

  // Fetch top community members
  const { data: topUsers } = useQuery({
    queryKey: ['/api/community/top-users'],
    queryFn: () => ({
      users: [
        {
          id: '1',
          name: 'ArbiKing',
          avatar: '/avatars/top1.jpg',
          level: 'Legendary Master',
          reputation: 5680,
          totalPosts: 892,
          helpfulAnswers: 456,
          joinedAt: '2023-03-15',
          badges: ['Top Contributor', 'Expert Helper', 'Community Star']
        },
        {
          id: '2',
          name: 'QuickProfit',
          avatar: '/avatars/top2.jpg',
          level: 'Elite Trader',
          reputation: 4230,
          totalPosts: 634,
          helpfulAnswers: 321,
          joinedAt: '2023-05-22',
          badges: ['Speed Master', 'Technical Expert']
        },
        {
          id: '3',
          name: 'RiskManager',
          avatar: '/avatars/top3.jpg',
          level: 'Expert Analyst',
          reputation: 3890,
          totalPosts: 567,
          helpfulAnswers: 289,
          joinedAt: '2023-07-10',
          badges: ['Risk Expert', 'Strategy Guide']
        }
      ] as User[]
    })
  });

  const categories = [
    { id: 'all', name: 'All Topics', icon: MessageSquare },
    { id: 'strategy', name: 'Strategy', icon: Target },
    { id: 'analysis', name: 'Analysis', icon: TrendingUp },
    { id: 'technical', name: 'Technical', icon: Search },
    { id: 'legal', name: 'Legal & Tax', icon: Award },
    { id: 'tools', name: 'Tools', icon: Plus }
  ];

  const filteredPosts = postsData?.posts?.filter(post => {
    if (selectedCategory !== 'all' && post.category !== selectedCategory) return false;
    if (searchQuery && !post.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  }) || [];

  return (
    <div className="pl-6 pt-6 space-y-6">
      {/* Header - OddsJam Style with White Border */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardContent className="p-6">
          <h1 className="text-3xl font-bold text-white mb-2">Community Forum</h1>
          <p className="text-white">
            Connect with fellow traders, share strategies, and learn from the community
          </p>
        </CardContent>
      </Card>

      {/* Stats Overview - OddsJam Style */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Active</p>
                <p className="text-2xl font-bold text-[#00d4aa]">2,847</p>
                <p className="text-xs text-gray-300">members</p>
              </div>
              <Users className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Members</p>
                <p className="text-2xl font-bold text-[#00d4aa]">2,847</p>
                <p className="text-xs text-gray-300">total</p>
              </div>
              <Users className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Total Posts</p>
                <p className="text-2xl font-bold text-[#00d4aa]">12,456</p>
                <p className="text-xs text-gray-300">all time</p>
              </div>
              <MessageSquare className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Helpful Answers</p>
                <p className="text-2xl font-bold text-[#00d4aa]">3,891</p>
                <p className="text-xs text-gray-300">verified</p>
              </div>
              <ThumbsUp className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Online Now</p>
                <p className="text-2xl font-bold text-[#00d4aa]">147</p>
                <p className="text-xs text-gray-300">active</p>
              </div>
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full animate-pulse" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="discussions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-white/10 p-1 rounded-lg backdrop-blur-sm">
          <TabsTrigger value="discussions" className="text-gray-300 data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">Discussions</TabsTrigger>
          <TabsTrigger value="leaderboard" className="text-gray-300 data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">Top Contributors</TabsTrigger>
          <TabsTrigger value="guidelines" className="text-gray-300 data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">Guidelines</TabsTrigger>
        </TabsList>

        <TabsContent value="discussions" className="space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <Input
                placeholder="Search discussions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
            <Button className="flex items-center gap-2 bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white">
              <Plus className="w-4 h-4" />
              New Discussion
            </Button>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 ${
                  selectedCategory === category.id 
                    ? 'bg-[#00d4aa] text-white hover:bg-[#00d4aa]/80' 
                    : 'bg-white/10 text-gray-300 border-white/20 hover:bg-white/20'
                }`}
              >
                <category.icon className="w-4 h-4" />
                {category.name}
              </Button>
            ))}
          </div>

          {/* Posts List */}
          <div className="space-y-4">
            {filteredPosts.map(post => (
              <Card key={post.id} className={`bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-all ${post.isSticky ? 'border-[#00d4aa]/50 bg-[#00d4aa]/5' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      {/* Title and Badges */}
                      <div className="flex items-center gap-3">
                        {post.isSticky && (
                          <Badge className="bg-[#00d4aa]/20 text-[#00d4aa] border-[#00d4aa]/30">Pinned</Badge>
                        )}
                        {post.hasReward && (
                          <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">💰 Reward</Badge>
                        )}
                        <h3 className="font-semibold text-lg text-white hover:text-[#00d4aa] cursor-pointer transition-colors">
                          {post.title}
                        </h3>
                      </div>

                      {/* Content Preview */}
                      <p className="text-gray-300 line-clamp-2">{post.content}</p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs bg-white/10 text-gray-300 border-white/20">
                            #{tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Author and Stats */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full" />
                          <div>
                            <p className="font-medium text-sm text-white">{post.author.name}</p>
                            <p className="text-xs text-gray-400">{post.author.level}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400" />
                            <span className="text-sm text-gray-300">{post.author.reputation}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            {post.replies}
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {post.views}
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="w-4 h-4" />
                            {post.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {new Date(post.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Contributors */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Top Contributors</CardTitle>
                <CardDescription className="text-gray-300">Most helpful community members</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topUsers?.users?.map((user, index) => (
                    <div key={user.id} className="flex items-center gap-4 p-4 rounded-lg bg-white/10 backdrop-blur-sm">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        index === 0 ? 'bg-yellow-400 text-black' :
                        index === 1 ? 'bg-gray-300 text-black' :
                        index === 2 ? 'bg-orange-400 text-black' :
                        'bg-gray-500 text-white'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-white">{user.name}</h4>
                          {index === 0 && <Crown className="w-4 h-4 text-yellow-400" />}
                        </div>
                        <p className="text-sm text-gray-300">{user.level}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-400">
                          <span>{user.reputation} reputation</span>
                          <span>{user.helpfulAnswers} helpful answers</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Community Achievements */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Community Achievements</CardTitle>
                <CardDescription className="text-gray-300">Unlock rewards by helping others</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-white/20 rounded-lg bg-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-white">Helpful Helper</h4>
                      <Badge className="bg-blue-400/20 text-blue-400 border-blue-400/30">5 answers</Badge>
                    </div>
                    <p className="text-sm text-gray-300 mb-3">Answer 5 questions to unlock</p>
                    <div className="w-full bg-gray-600 rounded-full h-2">
                      <div className="bg-blue-400 h-2 rounded-full" style={{ width: '60%' }} />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">3/5 complete</p>
                  </div>

                  <div className="p-4 border border-white/20 rounded-lg bg-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-white">Community Star</h4>
                      <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">100 likes</Badge>
                    </div>
                    <p className="text-sm text-gray-300 mb-3">Receive 100 likes on your posts</p>
                    <div className="w-full bg-gray-600 rounded-full h-2">
                      <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '25%' }} />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">25/100 complete</p>
                  </div>

                  <div className="p-4 border border-[#00d4aa]/50 rounded-lg bg-[#00d4aa]/10">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-[#00d4aa]">First Post</h4>
                      <Badge className="bg-[#00d4aa]/20 text-[#00d4aa] border-[#00d4aa]/30">✓ Unlocked</Badge>
                    </div>
                    <p className="text-sm text-[#00d4aa]/80">Make your first post in the community</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="guidelines" className="space-y-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Community Guidelines</CardTitle>
              <CardDescription className="text-gray-300">Help us maintain a helpful and respectful community</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-[#00d4aa]">✅ Do's</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>• Share your trading strategies and experiences</li>
                    <li>• Help other traders with constructive advice</li>
                    <li>• Use relevant tags and categories for your posts</li>
                    <li>• Search before posting to avoid duplicates</li>
                    <li>• Provide context and details in your questions</li>
                    <li>• Acknowledge helpful answers with likes and thanks</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2 text-red-400">❌ Don'ts</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>• Share specific betting tips or guaranteed wins</li>
                    <li>• Post referral links or promotional content</li>
                    <li>• Share copyrighted odds or proprietary data</li>
                    <li>• Engage in personal attacks or harassment</li>
                    <li>• Spam the forum with repetitive content</li>
                    <li>• Share account details or login credentials</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2 text-yellow-400">🏆 Earning Reputation</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>• +10 points for each helpful answer marked as solution</li>
                    <li>• +5 points for each like received on your posts</li>
                    <li>• +2 points for each quality post or comment</li>
                    <li>• +50 bonus for completing community challenges</li>
                    <li>• Reputation unlocks special privileges and badges</li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-400/10 rounded-lg border border-blue-400/30 backdrop-blur-sm">
                  <h4 className="font-medium text-blue-400 mb-2">Need Help?</h4>
                  <p className="text-blue-300 text-sm">
                    Contact our community moderators if you encounter any issues or have questions about the guidelines.
                    We're here to help create the best possible experience for all traders.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}