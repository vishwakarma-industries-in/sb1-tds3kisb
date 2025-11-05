import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Lightbulb, 
  RefreshCw, 
  TestTube, 
  Bug, 
  FileText, 
  Code, 
  Zap,
  Sparkles,
  Brain,
  MessageSquare,
  Settings,
  History,
  Bookmark,
  Star,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Download,
  Share
} from 'lucide-react';
import { AIMessage, Theme, FileNode, AISuggestion } from '../../types';

interface AIAssistantProps {
  theme: Theme;
  activeFile: FileNode | null;
  messages: AIMessage[];
  onSendMessage: (message: string, type?: 'chat' | 'explain' | 'refactor' | 'test' | 'debug') => void;
  onApplySuggestion: (suggestion: AISuggestion) => void;
  isProcessing: boolean;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({
  theme,
  activeFile,
  messages,
  onSendMessage,
  onApplySuggestion,
  isProcessing
}) => {
  const [input, setInput] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'suggestions' | 'history'>('chat');
  const [selectedCode, setSelectedCode] = useState('');
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;
    
    onSendMessage(input);
    setInput('');
  };

  const quickActions = [
    {
      icon: <Lightbulb size={14} className="text-yellow-400" />,
      label: 'Explain Code',
      action: () => onSendMessage(`Explain this code: ${selectedCode || activeFile?.content?.slice(0, 200) || 'current file'}`, 'explain')
    },
    {
      icon: <RefreshCw size={14} className="text-green-400" />,
      label: 'Refactor',
      action: () => onSendMessage(`Refactor this code: ${selectedCode || activeFile?.content?.slice(0, 200) || 'current file'}`, 'refactor')
    },
    {
      icon: <TestTube size={14} className="text-purple-400" />,
      label: 'Generate Tests',
      action: () => onSendMessage(`Generate unit tests for: ${selectedCode || activeFile?.name || 'current file'}`, 'test')
    },
    {
      icon: <Bug size={14} className="text-red-400" />,
      label: 'Debug',
      action: () => onSendMessage(`Help debug this code: ${selectedCode || activeFile?.content?.slice(0, 200) || 'current file'}`, 'debug')
    },
    {
      icon: <FileText size={14} className="text-blue-400" />,
      label: 'Write Docs',
      action: () => onSendMessage(`Write documentation for: ${selectedCode || activeFile?.name || 'current file'}`)
    },
    {
      icon: <Code size={14} className="text-cyan-400" />,
      label: 'Optimize',
      action: () => onSendMessage(`Optimize this code for performance: ${selectedCode || activeFile?.content?.slice(0, 200) || 'current file'}`)
    }
  ];

  const aiSuggestions: AISuggestion[] = [
    {
      id: '1',
      type: 'fix',
      title: 'Fix potential null reference',
      description: 'Add null check before accessing object properties',
      code: 'if (obj && obj.property) { ... }',
      line: 15
    },
    {
      id: '2',
      type: 'optimize',
      title: 'Optimize loop performance',
      description: 'Use map() instead of forEach for better performance',
      code: 'const results = items.map(item => transform(item));',
      line: 23
    },
    {
      id: '3',
      type: 'refactor',
      title: 'Extract reusable function',
      description: 'This logic appears multiple times and should be extracted',
      code: 'const validateInput = (input) => { ... }',
      line: 8
    }
  ];

  const renderMessage = (message: AIMessage) => (
    <div
      key={message.id}
      className={`flex gap-3 mb-4 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
    >
      <div 
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          message.type === 'ai' ? 'bg-gradient-to-br from-blue-500 to-purple-600' : 
          message.type === 'system' ? 'bg-gray-500' : 'bg-blue-600'
        }`}
      >
        {message.type === 'ai' ? <Brain size={14} /> : 
         message.type === 'system' ? <Zap size={14} /> : 
         <span className="text-xs font-bold">U</span>}
      </div>
      
      <div 
        className={`max-w-[85%] p-3 rounded-lg text-sm ${
          message.type === 'user' 
            ? 'bg-blue-500 text-white' 
            : message.type === 'system'
            ? 'bg-gray-500/20'
            : 'bg-white/10'
        }`}
      >
        <div className="whitespace-pre-wrap">{message.content}</div>
        
        {message.codeSnippet && (
          <div className="mt-2 p-2 bg-black/30 rounded font-mono text-xs overflow-x-auto">
            <pre>{message.codeSnippet}</pre>
          </div>
        )}
        
        <div className="flex items-center justify-between mt-2">
          <div className="text-xs opacity-70">
            {message.timestamp.toLocaleTimeString()}
          </div>
          
          {message.type === 'ai' && (
            <div className="flex items-center gap-1">
              <button className="p-1 rounded hover:bg-white/20" title="Copy">
                <Copy size={12} />
              </button>
              <button className="p-1 rounded hover:bg-white/20" title="Like">
                <ThumbsUp size={12} />
              </button>
              <button className="p-1 rounded hover:bg-white/20" title="Dislike">
                <ThumbsDown size={12} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b" style={{ borderColor: theme.colors.border }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center">
              <Brain size={12} className="text-white" />
            </div>
            <div>
              <h3 className="font-medium text-sm">NeuroX AI v1</h3>
              <p className="text-xs" style={{ color: theme.colors.textSecondary }}>
                gemini-2.0-flash • Vishwakarma Industries
              </p>
            </div>
          </div>
          <button className="p-1 rounded hover:bg-white/10">
            <Settings size={14} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b" style={{ borderColor: theme.colors.border }}>
          {[
            { id: 'chat', label: 'Chat', icon: <MessageSquare size={12} /> },
            { id: 'suggestions', label: 'Suggestions', icon: <Sparkles size={12} /> },
            { id: 'history', label: 'History', icon: <History size={12} /> }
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
      </div>

      {/* Quick Actions */}
      <div className="p-3 border-b" style={{ borderColor: theme.colors.border }}>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className="flex items-center gap-2 p-2 rounded hover:bg-white/10 text-xs transition-colors"
              disabled={isProcessing}
            >
              {action.icon}
              <span className="truncate">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'chat' && (
          <div className="h-full flex flex-col">
            {/* Messages */}
            <div 
              ref={chatRef}
              className="flex-1 overflow-y-auto p-3"
            >
              {messages.map(renderMessage)}
              
              {isProcessing && (
                <div className="flex gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <Brain size={14} className="animate-pulse" />
                  </div>
                  <div className="bg-white/10 p-3 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <span className="text-sm ml-2">NeuroX is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 border-t" style={{ borderColor: theme.colors.border }}>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask NeuroX AI anything..."
                  className="flex-1 p-2 bg-white/10 border border-transparent rounded text-sm outline-none focus:border-blue-400"
                  disabled={isProcessing}
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 rounded transition-colors"
                  disabled={!input.trim() || isProcessing}
                >
                  <Send size={14} />
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'suggestions' && (
          <div className="p-3 space-y-3">
            <div className="text-sm font-medium">AI Code Suggestions</div>
            {aiSuggestions.map(suggestion => (
              <div
                key={suggestion.id}
                className="p-3 bg-white/5 rounded-lg border border-white/10 hover:border-blue-400/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      suggestion.type === 'fix' ? 'bg-red-400' :
                      suggestion.type === 'optimize' ? 'bg-green-400' :
                      suggestion.type === 'refactor' ? 'bg-blue-400' :
                      'bg-purple-400'
                    }`} />
                    <span className="text-sm font-medium">{suggestion.title}</span>
                  </div>
                  <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded">
                    Line {suggestion.line}
                  </span>
                </div>
                
                <p className="text-xs mb-2" style={{ color: theme.colors.textSecondary }}>
                  {suggestion.description}
                </p>
                
                <div className="bg-black/30 p-2 rounded font-mono text-xs mb-2 overflow-x-auto">
                  <pre>{suggestion.code}</pre>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onApplySuggestion(suggestion)}
                    className="px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-xs transition-colors"
                  >
                    Apply
                  </button>
                  <button className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-xs transition-colors">
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
            
            {aiSuggestions.length === 0 && (
              <div className="text-center py-8" style={{ color: theme.colors.textSecondary }}>
                <Sparkles size={24} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No suggestions available</p>
                <p className="text-xs">Start coding to get AI recommendations</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="p-3">
            <div className="text-sm font-medium mb-3">Recent AI Interactions</div>
            <div className="space-y-2">
              {messages.slice(-10).map(message => (
                <div
                  key={message.id}
                  className="p-2 bg-white/5 rounded border border-white/10 hover:border-blue-400/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-1">
                    {message.type === 'ai' ? <Brain size={12} className="text-blue-400" /> : <span className="w-3 h-3 bg-gray-400 rounded-full" />}
                    <span className="text-xs font-medium">
                      {message.type === 'ai' ? 'NeuroX AI' : 'You'}
                    </span>
                    <span className="text-xs" style={{ color: theme.colors.textSecondary }}>
                      {message.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-xs line-clamp-2" style={{ color: theme.colors.textSecondary }}>
                    {message.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* AI Status */}
      <div className="p-3 border-t" style={{ borderColor: theme.colors.border }}>
        <div className="flex items-center justify-between text-xs" style={{ color: theme.colors.textSecondary }}>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span>AI Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Model: NeuroX v1</span>
            <button className="p-1 rounded hover:bg-white/10">
              <Settings size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};