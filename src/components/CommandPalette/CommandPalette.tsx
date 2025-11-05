import React, { useState, useEffect, useRef } from 'react';
import { 
  Command, 
  Search, 
  FileText, 
  Folder, 
  Terminal, 
  Settings, 
  Palette, 
  Bot, 
  Play, 
  Bug, 
  GitBranch,
  Package,
  Zap,
  Eye,
  Code,
  TestTube,
  RefreshCw,
  Download,
  Upload,
  Save,
  Copy,
  Scissors,
  RotateCcw
} from 'lucide-react';
import { Theme, FileNode } from '../../types';
import Fuse from 'fuse.js';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: Theme;
  files: FileNode[];
  onExecuteCommand: (command: string, args?: any) => void;
}

interface CommandItem {
  id: string;
  title: string;
  description: string;
  category: 'file' | 'edit' | 'view' | 'run' | 'ai' | 'git' | 'terminal' | 'settings';
  icon: JSX.Element;
  shortcut?: string;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  theme,
  files,
  onExecuteCommand
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const commands: CommandItem[] = [
    // File Operations
    {
      id: 'file.new',
      title: 'New File',
      description: 'Create a new file',
      category: 'file',
      icon: <FileText size={16} />,
      shortcut: 'Ctrl+N',
      action: () => onExecuteCommand('file.new')
    },
    {
      id: 'file.newFolder',
      title: 'New Folder',
      description: 'Create a new folder',
      category: 'file',
      icon: <Folder size={16} />,
      shortcut: 'Ctrl+Shift+N',
      action: () => onExecuteCommand('file.newFolder')
    },
    {
      id: 'file.save',
      title: 'Save File',
      description: 'Save the current file',
      category: 'file',
      icon: <Save size={16} />,
      shortcut: 'Ctrl+S',
      action: () => onExecuteCommand('file.save')
    },
    {
      id: 'file.saveAll',
      title: 'Save All Files',
      description: 'Save all modified files',
      category: 'file',
      icon: <Save size={16} />,
      shortcut: 'Ctrl+Shift+S',
      action: () => onExecuteCommand('file.saveAll')
    },

    // Edit Operations
    {
      id: 'edit.copy',
      title: 'Copy',
      description: 'Copy selected text',
      category: 'edit',
      icon: <Copy size={16} />,
      shortcut: 'Ctrl+C',
      action: () => onExecuteCommand('edit.copy')
    },
    {
      id: 'edit.cut',
      title: 'Cut',
      description: 'Cut selected text',
      category: 'edit',
      icon: <Scissors size={16} />,
      shortcut: 'Ctrl+X',
      action: () => onExecuteCommand('edit.cut')
    },
    {
      id: 'edit.undo',
      title: 'Undo',
      description: 'Undo last action',
      category: 'edit',
      icon: <RotateCcw size={16} />,
      shortcut: 'Ctrl+Z',
      action: () => onExecuteCommand('edit.undo')
    },

    // View Operations
    {
      id: 'view.toggleTerminal',
      title: 'Toggle Terminal',
      description: 'Show/hide terminal panel',
      category: 'view',
      icon: <Terminal size={16} />,
      shortcut: 'Ctrl+`',
      action: () => onExecuteCommand('view.toggleTerminal')
    },
    {
      id: 'view.toggleSidebar',
      title: 'Toggle Sidebar',
      description: 'Show/hide file explorer',
      category: 'view',
      icon: <Folder size={16} />,
      shortcut: 'Ctrl+B',
      action: () => onExecuteCommand('view.toggleSidebar')
    },
    {
      id: 'view.toggleAI',
      title: 'Toggle AI Assistant',
      description: 'Show/hide AI panel',
      category: 'view',
      icon: <Bot size={16} />,
      shortcut: 'Ctrl+Shift+A',
      action: () => onExecuteCommand('view.toggleAI')
    },
    {
      id: 'view.switchTheme',
      title: 'Switch Theme',
      description: 'Toggle between dark and light theme',
      category: 'view',
      icon: <Palette size={16} />,
      action: () => onExecuteCommand('view.switchTheme')
    },

    // Run Operations
    {
      id: 'run.file',
      title: 'Run File',
      description: 'Execute current file',
      category: 'run',
      icon: <Play size={16} />,
      shortcut: 'F5',
      action: () => onExecuteCommand('run.file')
    },
    {
      id: 'run.debug',
      title: 'Start Debugging',
      description: 'Start debug session',
      category: 'run',
      icon: <Bug size={16} />,
      shortcut: 'F9',
      action: () => onExecuteCommand('run.debug')
    },
    {
      id: 'run.test',
      title: 'Run Tests',
      description: 'Execute test suite',
      category: 'run',
      icon: <TestTube size={16} />,
      action: () => onExecuteCommand('run.test')
    },

    // AI Operations
    {
      id: 'ai.explain',
      title: 'AI: Explain Code',
      description: 'Get AI explanation of selected code',
      category: 'ai',
      icon: <Bot size={16} />,
      action: () => onExecuteCommand('ai.explain')
    },
    {
      id: 'ai.refactor',
      title: 'AI: Refactor Code',
      description: 'Get AI refactoring suggestions',
      category: 'ai',
      icon: <RefreshCw size={16} />,
      action: () => onExecuteCommand('ai.refactor')
    },
    {
      id: 'ai.generateTests',
      title: 'AI: Generate Tests',
      description: 'Generate unit tests with AI',
      category: 'ai',
      icon: <TestTube size={16} />,
      action: () => onExecuteCommand('ai.generateTests')
    },
    {
      id: 'ai.fixBug',
      title: 'AI: Fix Bug',
      description: 'Get AI bug fix suggestions',
      category: 'ai',
      icon: <Bug size={16} />,
      action: () => onExecuteCommand('ai.fixBug')
    },

    // Git Operations
    {
      id: 'git.commit',
      title: 'Git: Commit',
      description: 'Commit staged changes',
      category: 'git',
      icon: <GitBranch size={16} />,
      action: () => onExecuteCommand('git.commit')
    },
    {
      id: 'git.push',
      title: 'Git: Push',
      description: 'Push commits to remote',
      category: 'git',
      icon: <Upload size={16} />,
      action: () => onExecuteCommand('git.push')
    },
    {
      id: 'git.pull',
      title: 'Git: Pull',
      description: 'Pull changes from remote',
      category: 'git',
      icon: <Download size={16} />,
      action: () => onExecuteCommand('git.pull')
    },

    // Terminal Operations
    {
      id: 'terminal.new',
      title: 'New Terminal',
      description: 'Open new terminal tab',
      category: 'terminal',
      icon: <Terminal size={16} />,
      action: () => onExecuteCommand('terminal.new')
    },
    {
      id: 'terminal.clear',
      title: 'Clear Terminal',
      description: 'Clear terminal output',
      category: 'terminal',
      icon: <RefreshCw size={16} />,
      action: () => onExecuteCommand('terminal.clear')
    },

    // Settings
    {
      id: 'settings.open',
      title: 'Open Settings',
      description: 'Open NeuroX settings',
      category: 'settings',
      icon: <Settings size={16} />,
      action: () => onExecuteCommand('settings.open')
    },
    {
      id: 'settings.keybindings',
      title: 'Keyboard Shortcuts',
      description: 'View and edit keybindings',
      category: 'settings',
      icon: <Command size={16} />,
      action: () => onExecuteCommand('settings.keybindings')
    }
  ];

  // Add file commands dynamically
  const getAllFiles = (files: FileNode[]): FileNode[] => {
    let allFiles: FileNode[] = [];
    files.forEach(file => {
      if (file.type === 'file') {
        allFiles.push(file);
      }
      if (file.children) {
        allFiles = [...allFiles, ...getAllFiles(file.children)];
      }
    });
    return allFiles;
  };

  const fileCommands: CommandItem[] = getAllFiles(files).map(file => ({
    id: `file.open.${file.id}`,
    title: `Open ${file.name}`,
    description: `Open file: ${file.path}`,
    category: 'file',
    icon: <FileText size={16} />,
    action: () => onExecuteCommand('file.open', { file })
  }));

  const allCommands = [...commands, ...fileCommands];

  // Fuzzy search setup
  const fuse = new Fuse(allCommands, {
    keys: ['title', 'description', 'category'],
    threshold: 0.3,
    includeScore: true
  });

  const filteredCommands = query.trim() 
    ? fuse.search(query).map(result => result.item)
    : allCommands;

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => Math.min(prev + 1, filteredCommands.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => Math.max(prev - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
          onClose();
        }
        break;
      case 'Escape':
        onClose();
        break;
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'file': 'text-blue-400',
      'edit': 'text-green-400',
      'view': 'text-purple-400',
      'run': 'text-orange-400',
      'ai': 'text-pink-400',
      'git': 'text-red-400',
      'terminal': 'text-cyan-400',
      'settings': 'text-gray-400'
    };
    return colors[category] || 'text-gray-400';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center pt-20 z-50">
      <div 
        className="w-[600px] max-h-[500px] rounded-lg shadow-2xl border overflow-hidden"
        style={{ 
          backgroundColor: theme.colors.sidebar,
          borderColor: theme.colors.border 
        }}
      >
        {/* Header */}
        <div className="p-4 border-b" style={{ borderColor: theme.colors.border }}>
          <div className="flex items-center gap-3">
            <Command size={20} className="text-blue-400" />
            <div>
              <h2 className="font-bold">NeuroX Command Palette</h2>
              <p className="text-xs" style={{ color: theme.colors.textSecondary }}>
                Type to search commands, files, and AI actions
              </p>
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="p-4 border-b" style={{ borderColor: theme.colors.border }}>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-3 text-gray-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search commands (type '>' for commands, '@' for symbols, '#' for files)..."
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-transparent rounded-lg text-sm outline-none focus:border-blue-400"
            />
          </div>
        </div>

        {/* Results */}
        <div 
          ref={listRef}
          className="max-h-80 overflow-y-auto"
        >
          {filteredCommands.length > 0 ? (
            <div className="p-2">
              {filteredCommands.map((command, index) => (
                <div
                  key={command.id}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    index === selectedIndex 
                      ? 'bg-blue-500/20 border border-blue-400/50' 
                      : 'hover:bg-white/5'
                  }`}
                  onClick={() => {
                    command.action();
                    onClose();
                  }}
                >
                  <div className={`${getCategoryColor(command.category)}`}>
                    {command.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{command.title}</span>
                      <span className="text-xs px-1 rounded" style={{ 
                        backgroundColor: theme.colors.accent + '20',
                        color: theme.colors.accent 
                      }}>
                        {command.category}
                      </span>
                    </div>
                    <p className="text-xs" style={{ color: theme.colors.textSecondary }}>
                      {command.description}
                    </p>
                  </div>
                  
                  {command.shortcut && (
                    <div className="text-xs px-2 py-1 bg-white/10 rounded">
                      {command.shortcut}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center" style={{ color: theme.colors.textSecondary }}>
              <Search size={24} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm">No commands found</p>
              <p className="text-xs">Try a different search term</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t text-xs" style={{ 
          borderColor: theme.colors.border,
          color: theme.colors.textSecondary 
        }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span>↑↓ Navigate</span>
              <span>↵ Execute</span>
              <span>Esc Close</span>
            </div>
            <span>{filteredCommands.length} commands</span>
          </div>
        </div>
      </div>
    </div>
  );
};