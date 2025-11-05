import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Star, 
  Download, 
  Trash2, 
  Settings, 
  Filter,
  TrendingUp,
  Clock,
  Award,
  Shield,
  Zap,
  Palette,
  Code,
  Bot,
  Wrench
} from 'lucide-react';
import { Theme, Extension } from '../../types';

interface ExtensionMarketplaceProps {
  theme: Theme;
  installedExtensions: Extension[];
  onInstallExtension: (extension: Extension) => void;
  onUninstallExtension: (extensionId: string) => void;
  onToggleExtension: (extensionId: string) => void;
}

export const ExtensionMarketplace: React.FC<ExtensionMarketplaceProps> = ({
  theme,
  installedExtensions,
  onInstallExtension,
  onUninstallExtension,
  onToggleExtension
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'recent' | 'rating'>('popular');
  const [activeTab, setActiveTab] = useState<'marketplace' | 'installed'>('marketplace');

  const mockExtensions: Extension[] = [
    {
      id: 'neurox-ai-plus',
      name: 'NeuroX AI Plus',
      version: '2.1.0',
      description: 'Enhanced AI capabilities with advanced code generation, multi-model support, and voice commands.',
      author: 'Vishwakarma Industries',
      icon: '🧠',
      enabled: true,
      category: 'ai',
      downloads: 125000,
      rating: 4.9
    },
    {
      id: 'python-advanced',
      name: 'Python Advanced Tools',
      version: '1.8.2',
      description: 'Complete Python development suite with debugging, linting, testing, and virtual environment management.',
      author: 'Python Foundation',
      icon: '🐍',
      enabled: false,
      category: 'language',
      downloads: 89000,
      rating: 4.7
    },
    {
      id: 'rust-analyzer-pro',
      name: 'Rust Analyzer Pro',
      version: '0.9.1',
      description: 'Professional Rust development with advanced type checking, cargo integration, and performance profiling.',
      author: 'Rust Team',
      icon: '🦀',
      enabled: false,
      category: 'language',
      downloads: 67000,
      rating: 4.8
    },
    {
      id: 'neurox-dark-pro',
      name: 'NeuroX Dark Pro',
      version: '1.5.0',
      description: 'Premium dark theme with customizable colors, syntax highlighting, and UI animations.',
      author: 'Vishwakarma Industries',
      icon: '🎨',
      enabled: true,
      category: 'theme',
      downloads: 156000,
      rating: 4.6
    },
    {
      id: 'git-lens-advanced',
      name: 'Git Lens Advanced',
      version: '3.2.1',
      description: 'Advanced Git integration with blame annotations, history visualization, and merge conflict resolution.',
      author: 'GitKraken',
      icon: '📊',
      enabled: false,
      category: 'tool',
      downloads: 234000,
      rating: 4.8
    },
    {
      id: 'live-share-pro',
      name: 'Live Share Pro',
      version: '2.0.3',
      description: 'Real-time collaboration with voice chat, screen sharing, and synchronized debugging sessions.',
      author: 'Microsoft',
      icon: '🤝',
      enabled: false,
      category: 'productivity',
      downloads: 178000,
      rating: 4.5
    }
  ];

  const categories = [
    { id: 'all', label: 'All', icon: <Package size={14} /> },
    { id: 'ai', label: 'AI Tools', icon: <Bot size={14} /> },
    { id: 'language', label: 'Languages', icon: <Code size={14} /> },
    { id: 'theme', label: 'Themes', icon: <Palette size={14} /> },
    { id: 'tool', label: 'Tools', icon: <Wrench size={14} /> },
    { id: 'productivity', label: 'Productivity', icon: <Zap size={14} /> }
  ];

  const getCategoryIcon = (category: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      'ai': <Bot size={16} className="text-purple-400" />,
      'language': <Code size={16} className="text-blue-400" />,
      'theme': <Palette size={16} className="text-pink-400" />,
      'tool': <Wrench size={16} className="text-green-400" />,
      'productivity': <Zap size={16} className="text-yellow-400" />
    };
    return iconMap[category] || <Package size={16} className="text-gray-400" />;
  };

  const filteredExtensions = mockExtensions
    .filter(ext => 
      (selectedCategory === 'all' || ext.category === selectedCategory) &&
      (ext.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
       ext.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
       ext.author.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.downloads - a.downloads;
        case 'rating':
          return b.rating - a.rating;
        case 'recent':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  const isInstalled = (extensionId: string) => 
    installedExtensions.some(ext => ext.id === extensionId);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b" style={{ borderColor: theme.colors.border }}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-sm">EXTENSIONS</h3>
          <button className="p-1 rounded hover:bg-white/10">
            <Settings size={14} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b mb-3" style={{ borderColor: theme.colors.border }}>
          {[
            { id: 'marketplace', label: 'Marketplace', icon: <Package size={12} /> },
            { id: 'installed', label: 'Installed', icon: <Download size={12} /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
                activeTab === tab.id 
                  ? 'border-blue-400 text-blue-400' 
                  : 'border-transparent hover:text-blue-400'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search size={14} className="absolute left-2 top-2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search extensions..."
            className="w-full pl-8 pr-3 py-1.5 bg-white/10 border border-transparent rounded text-sm outline-none focus:border-blue-400"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white/10 border border-transparent rounded px-2 py-1 text-xs outline-none focus:border-blue-400"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-white/10 border border-transparent rounded px-2 py-1 text-xs outline-none focus:border-blue-400"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="recent">Recently Updated</option>
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'marketplace' && (
          <div className="p-3 space-y-3">
            {filteredExtensions.map(extension => (
              <div
                key={extension.id}
                className="p-3 bg-white/5 rounded-lg border border-white/10 hover:border-blue-400/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center text-lg">
                    {extension.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm">{extension.name}</h4>
                      <span className="text-xs px-1 rounded" style={{ 
                        backgroundColor: theme.colors.accent + '20',
                        color: theme.colors.accent 
                      }}>
                        v{extension.version}
                      </span>
                    </div>
                    
                    <p className="text-xs mb-2" style={{ color: theme.colors.textSecondary }}>
                      {extension.description}
                    </p>
                    
                    <div className="flex items-center gap-3 text-xs" style={{ color: theme.colors.textSecondary }}>
                      <span className="flex items-center gap-1">
                        <Download size={10} />
                        {extension.downloads.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star size={10} className="text-yellow-400" />
                        {extension.rating}
                      </span>
                      <span>{extension.author}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    {getCategoryIcon(extension.category)}
                    {isInstalled(extension.id) ? (
                      <button
                        onClick={() => onUninstallExtension(extension.id)}
                        className="px-3 py-1 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded text-xs transition-colors"
                      >
                        Uninstall
                      </button>
                    ) : (
                      <button
                        onClick={() => onInstallExtension(extension)}
                        className="px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-xs transition-colors"
                      >
                        Install
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'installed' && (
          <div className="p-3 space-y-3">
            {installedExtensions.map(extension => (
              <div
                key={extension.id}
                className="p-3 bg-white/5 rounded-lg border border-white/10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center">
                      {extension.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{extension.name}</h4>
                      <p className="text-xs" style={{ color: theme.colors.textSecondary }}>
                        v{extension.version} by {extension.author}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggleExtension(extension.id)}
                      className={`w-8 h-4 rounded-full transition-colors ${
                        extension.enabled ? 'bg-green-500' : 'bg-gray-600'
                      }`}
                    >
                      <div className={`w-3 h-3 bg-white rounded-full transition-transform ${
                        extension.enabled ? 'translate-x-4' : 'translate-x-0.5'
                      }`} />
                    </button>
                    
                    <button
                      onClick={() => onUninstallExtension(extension.id)}
                      className="p-1 rounded hover:bg-white/10 text-red-400"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {installedExtensions.length === 0 && (
              <div className="text-center py-8" style={{ color: theme.colors.textSecondary }}>
                <Package size={24} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No extensions installed</p>
                <p className="text-xs">Browse the marketplace to find extensions</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};