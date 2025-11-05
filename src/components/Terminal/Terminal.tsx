import React, { useState, useRef, useEffect } from 'react';
import { 
  Terminal as TerminalIcon, 
  Plus, 
  X, 
  Settings, 
  Maximize2, 
  Minimize2,
  Square,
  Play,
  Pause,
  RotateCcw,
  Download,
  Upload,
  Folder,
  Search
} from 'lucide-react';
import { Theme } from '../../types';

interface TerminalProps {
  theme: Theme;
  isVisible: boolean;
  onToggle: () => void;
  onResize: (height: number) => void;
}

interface TerminalTab {
  id: string;
  name: string;
  cwd: string;
  output: string[];
  history: string[];
  historyIndex: number;
  isActive: boolean;
  status: 'idle' | 'running' | 'error';
}

export const Terminal: React.FC<TerminalProps> = ({
  theme,
  isVisible,
  onToggle,
  onResize
}) => {
  const [tabs, setTabs] = useState<TerminalTab[]>([
    {
      id: '1',
      name: 'vShell',
      cwd: '/home/project',
      output: [
        'NeuroX Code v1.0.0 - AI-Powered IDE',
        'Created by Vishwakarma Industries (2025)',
        'Developer: Abhishek Vishwakarma',
        'AI Model: gemini-2.0-flash (NeuroX v1)',
        '',
        '🧠 Welcome to NeuroX vShell - Enhanced Terminal Experience',
        'Type "help" for available commands, "ai" for AI assistance.',
        ''
      ],
      history: [],
      historyIndex: -1,
      isActive: true,
      status: 'idle'
    }
  ]);
  
  const [activeTabId, setActiveTabId] = useState('1');
  const [input, setInput] = useState('');
  const [isMaximized, setIsMaximized] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeTab = tabs.find(tab => tab.id === activeTabId) || tabs[0];

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [activeTab.output]);

  useEffect(() => {
    if (isVisible && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isVisible, activeTabId]);

  const executeCommand = async (command: string) => {
    const trimmedCommand = command.trim();
    if (!trimmedCommand) return;

    // Add command to history
    const updatedTabs = tabs.map(tab => {
      if (tab.id === activeTabId) {
        return {
          ...tab,
          output: [...tab.output, `$ ${trimmedCommand}`],
          history: [...tab.history, trimmedCommand],
          historyIndex: -1,
          status: 'running' as const
        };
      }
      return tab;
    });
    setTabs(updatedTabs);

    // Simulate command execution
    setTimeout(() => {
      let response = '';
      let status: 'idle' | 'running' | 'error' = 'idle';

      switch (trimmedCommand.toLowerCase()) {
        case 'help':
          response = `NeuroX vShell v1.0.0 - Available Commands:

Core Commands:
  help              Show this help message
  clear             Clear terminal output
  ls, dir           List directory contents
  cd <path>         Change directory
  pwd               Show current directory
  mkdir <name>      Create directory
  touch <file>      Create empty file
  rm <file>         Remove file
  cat <file>        Display file contents
  echo <text>       Print text
  
NeuroX Commands:
  neurox            Show NeuroX information
  ai <prompt>       Ask AI assistant
  theme             Switch themes
  version           Show version info
  status            Show system status
  extensions        List installed extensions
  
Development:
  npm <command>     Run npm commands
  node <file>       Run Node.js file
  python <file>     Run Python file
  git <command>     Git operations
  build             Build project
  test              Run tests
  deploy            Deploy project
  
System:
  ps                Show running processes
  kill <pid>        Kill process
  env               Show environment variables
  history           Show command history`;
          break;

        case 'neurox':
          response = `🧠 NeuroX Code v1.0.0 - Advanced AI-Powered IDE

Created by: Abhishek Vishwakarma
Company: Vishwakarma Industries
Year: 2025
AI Model: gemini-2.0-flash (NeuroX v1)
API: Google Generative Language API
API Key: AIzaSyBb5PODqrabPjKD5_t_Vg7hoOqwabn_TxE

Features:
✓ Multi-language support (Python, C++, JS, Rust, etc.)
✓ AI-powered autocomplete and suggestions
✓ Integrated debugging and testing tools
✓ Real-time collaboration capabilities
✓ Advanced syntax highlighting and linting
✓ Extensible plugin architecture

Status: All systems operational 🚀`;
          break;

        case 'clear':
          setTabs(tabs.map(tab => 
            tab.id === activeTabId 
              ? { ...tab, output: [], status: 'idle' }
              : tab
          ));
          return;

        case 'ls':
        case 'dir':
          response = `src/           components/    hooks/         types/
package.json   tsconfig.json  vite.config.ts README.md
.gitignore     node_modules/  dist/          public/

Total: 12 items (4 directories, 8 files)`;
          break;

        case 'pwd':
          response = activeTab.cwd;
          break;

        case 'version':
          response = 'NeuroX Code v1.0.0 - AI-Powered IDE by Vishwakarma Industries (2025)';
          break;

        case 'status':
          response = `NeuroX System Status:
🟢 AI Assistant: Online (gemini-2.0-flash)
🟢 Code Editor: Ready
🟢 Terminal: Active
🟢 File System: Mounted
🟢 Extensions: 12 loaded
🟢 Git: Repository initialized
🟢 Build System: Ready
🟢 Debug Server: Listening on port 9229

Memory Usage: 245MB / 2GB
CPU Usage: 12%
Active Files: 3
Unsaved Changes: 1`;
          break;

        case 'extensions':
          response = `Installed Extensions:

Core Extensions:
  ✓ NeuroX AI Assistant v1.0.0
  ✓ Multi-Language Support v1.0.0
  ✓ Git Integration v1.0.0
  ✓ Debug Tools v1.0.0

Language Extensions:
  ✓ Python Support v3.11.0
  ✓ JavaScript/TypeScript v5.0.0
  ✓ C/C++ Tools v1.2.0
  ✓ Rust Analyzer v0.4.0

Theme Extensions:
  ✓ NeuroX Dark Theme v1.0.0
  ✓ NeuroX Light Theme v1.0.0

Total: 10 extensions active`;
          break;

        case 'theme':
          response = 'Available themes: NeuroX Dark, NeuroX Light, Custom Themes';
          break;

        default:
          if (trimmedCommand.startsWith('ai ')) {
            const prompt = trimmedCommand.substring(3);
            response = `🧠 NeuroX AI Response:

Analyzing your request: "${prompt}"

I'm your AI programming assistant. I can help with:
- Code generation and completion
- Bug fixing and debugging
- Code refactoring and optimization
- Test generation
- Documentation writing
- Performance analysis

For more detailed assistance, use the AI panel on the right sidebar.`;
          } else if (trimmedCommand.startsWith('cd ')) {
            const path = trimmedCommand.substring(3);
            response = `Changed directory to: ${path}`;
            // Update cwd for the tab
            setTabs(tabs.map(tab => 
              tab.id === activeTabId 
                ? { ...tab, cwd: path.startsWith('/') ? path : `${tab.cwd}/${path}` }
                : tab
            ));
          } else if (trimmedCommand.startsWith('echo ')) {
            response = trimmedCommand.substring(5);
          } else if (trimmedCommand.startsWith('npm ')) {
            response = `Running: ${trimmedCommand}
✓ Command executed successfully`;
          } else if (trimmedCommand.startsWith('git ')) {
            response = `Git: ${trimmedCommand.substring(4)}
✓ Git operation completed`;
          } else if (trimmedCommand === 'build') {
            response = `🔨 Building NeuroX project...
✓ TypeScript compilation successful
✓ Assets bundled
✓ Build completed in 2.3s`;
          } else if (trimmedCommand === 'test') {
            response = `🧪 Running tests...
✓ 24 tests passed
✓ 0 tests failed
✓ Coverage: 89.2%
✓ All tests completed in 1.8s`;
          } else if (trimmedCommand === 'deploy') {
            response = `🚀 Deploying to NeuroX Cloud...
✓ Build successful
✓ Assets uploaded
✓ Deployment complete
🌐 Live at: https://neurox-project.vercel.app`;
          } else {
            response = `Command not found: ${trimmedCommand}
Type 'help' for available commands.`;
            status = 'error';
          }
      }

      // Add response to output
      setTabs(tabs.map(tab => 
        tab.id === activeTabId 
          ? { 
              ...tab, 
              output: [...tab.output, response, ''],
              status 
            }
          : tab
      ));
    }, Math.random() * 500 + 200); // Simulate processing time
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIndex = Math.min(activeTab.historyIndex + 1, activeTab.history.length - 1);
      if (newIndex >= 0) {
        setInput(activeTab.history[activeTab.history.length - 1 - newIndex]);
        setTabs(tabs.map(tab => 
          tab.id === activeTabId ? { ...tab, historyIndex: newIndex } : tab
        ));
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIndex = Math.max(activeTab.historyIndex - 1, -1);
      if (newIndex === -1) {
        setInput('');
      } else {
        setInput(activeTab.history[activeTab.history.length - 1 - newIndex]);
      }
      setTabs(tabs.map(tab => 
        tab.id === activeTabId ? { ...tab, historyIndex: newIndex } : tab
      ));
    }
  };

  const createNewTab = () => {
    const newTab: TerminalTab = {
      id: Date.now().toString(),
      name: `vShell ${tabs.length + 1}`,
      cwd: '/home/project',
      output: ['NeuroX vShell - New Terminal Session', ''],
      history: [],
      historyIndex: -1,
      isActive: true,
      status: 'idle'
    };
    
    setTabs([...tabs, newTab]);
    setActiveTabId(newTab.id);
  };

  const closeTab = (tabId: string) => {
    if (tabs.length === 1) return;
    
    const newTabs = tabs.filter(tab => tab.id !== tabId);
    setTabs(newTabs);
    
    if (activeTabId === tabId) {
      setActiveTabId(newTabs[0].id);
    }
  };

  if (!isVisible) return null;

  return (
    <div 
      className={`border-t flex flex-col ${isMaximized ? 'fixed inset-0 z-50' : 'h-64'}`}
      style={{ 
        backgroundColor: theme.colors.sidebar,
        borderColor: theme.colors.border 
      }}
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between p-2 border-b" style={{ borderColor: theme.colors.border }}>
        <div className="flex items-center gap-2">
          {/* Terminal Tabs */}
          <div className="flex items-center gap-1">
            {tabs.map(tab => (
              <div
                key={tab.id}
                className={`flex items-center gap-2 px-3 py-1 rounded-t cursor-pointer transition-colors ${
                  tab.id === activeTabId 
                    ? 'bg-white/10 border-b-2 border-blue-400' 
                    : 'hover:bg-white/5'
                }`}
                onClick={() => setActiveTabId(tab.id)}
              >
                <TerminalIcon size={12} />
                <span className="text-xs">{tab.name}</span>
                <div className={`w-2 h-2 rounded-full ${
                  tab.status === 'running' ? 'bg-green-400 animate-pulse' :
                  tab.status === 'error' ? 'bg-red-400' :
                  'bg-gray-400'
                }`} />
                {tabs.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      closeTab(tab.id);
                    }}
                    className="p-0.5 rounded hover:bg-white/20"
                  >
                    <X size={10} />
                  </button>
                )}
              </div>
            ))}
          </div>
          
          <button
            onClick={createNewTab}
            className="p-1 rounded hover:bg-white/10"
            title="New Terminal"
          >
            <Plus size={14} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: theme.colors.textSecondary }}>
            {activeTab.cwd}
          </span>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="p-1 rounded hover:bg-white/10"
              title={isMaximized ? "Restore" : "Maximize"}
            >
              {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button className="p-1 rounded hover:bg-white/10" title="Settings">
              <Settings size={14} />
            </button>
            <button
              onClick={onToggle}
              className="p-1 rounded hover:bg-white/10"
              title="Close Terminal"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Terminal Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div 
          ref={terminalRef}
          className="flex-1 p-3 font-mono text-sm overflow-y-auto"
          style={{ backgroundColor: theme.colors.bg }}
        >
          {activeTab.output.map((line, index) => (
            <div key={index} className="whitespace-pre-wrap leading-relaxed">
              {line}
            </div>
          ))}
        </div>
        
        {/* Input */}
        <form onSubmit={handleSubmit} className="p-3 border-t" style={{ borderColor: theme.colors.border }}>
          <div className="flex items-center gap-2 font-mono text-sm">
            <span style={{ color: theme.colors.accent }}>
              {activeTab.cwd.split('/').pop() || 'neurox'}$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none"
              placeholder="Type command..."
              disabled={activeTab.status === 'running'}
            />
            {activeTab.status === 'running' && (
              <div className="flex items-center gap-2 text-xs" style={{ color: theme.colors.textSecondary }}>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Running...
              </div>
            )}
          </div>
        </form>
      </div>

      {/* Quick Actions Bar */}
      <div className="p-2 border-t flex items-center gap-2" style={{ borderColor: theme.colors.border }}>
        <button
          onClick={() => executeCommand('build')}
          className="flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10 text-xs"
        >
          <Play size={12} />
          Build
        </button>
        <button
          onClick={() => executeCommand('test')}
          className="flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10 text-xs"
        >
          <RotateCcw size={12} />
          Test
        </button>
        <button
          onClick={() => executeCommand('deploy')}
          className="flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10 text-xs"
        >
          <Upload size={12} />
          Deploy
        </button>
        
        <div className="flex-1" />
        
        <div className="text-xs" style={{ color: theme.colors.textSecondary }}>
          Lines: {activeTab.output.length} • History: {activeTab.history.length}
        </div>
      </div>
    </div>
  );
};