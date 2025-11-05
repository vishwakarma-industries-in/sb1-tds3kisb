import React from 'react';
import { 
  GitBranch, 
  Bot, 
  Zap, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Cpu,
  HardDrive,
  Wifi,
  Battery,
  Volume2,
  Bell,
  Settings
} from 'lucide-react';
import { Theme, FileNode, Problem } from '../../types';

interface StatusBarProps {
  theme: Theme;
  activeFile: FileNode | null;
  cursorPosition: { line: number; column: number };
  problems: Problem[];
  gitBranch: string;
  aiStatus: 'ready' | 'processing' | 'error';
  isOnline: boolean;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  theme,
  activeFile,
  cursorPosition,
  problems,
  gitBranch,
  aiStatus,
  isOnline
}) => {
  const errorCount = problems.filter(p => p.severity === 'error').length;
  const warningCount = problems.filter(p => p.severity === 'warning').length;
  const infoCount = problems.filter(p => p.severity === 'info').length;

  const getLanguageDisplayName = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    const languageMap: { [key: string]: string } = {
      'js': 'JavaScript',
      'jsx': 'React JSX',
      'ts': 'TypeScript',
      'tsx': 'React TSX',
      'py': 'Python',
      'cpp': 'C++',
      'c': 'C',
      'rs': 'Rust',
      'go': 'Go',
      'java': 'Java',
      'html': 'HTML',
      'css': 'CSS',
      'json': 'JSON',
      'md': 'Markdown',
      'sql': 'SQL',
      'sh': 'Shell',
      'yml': 'YAML',
      'yaml': 'YAML'
    };
    return languageMap[ext || ''] || 'Plain Text';
  };

  return (
    <div 
      className="flex items-center justify-between px-4 py-1 text-xs border-t"
      style={{ 
        backgroundColor: theme.colors.sidebar,
        borderColor: theme.colors.border,
        color: theme.colors.textSecondary 
      }}
    >
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Git Branch */}
        <button className="flex items-center gap-1 hover:bg-white/10 px-2 py-1 rounded transition-colors">
          <GitBranch size={12} />
          <span>{gitBranch}</span>
        </button>

        {/* Problems */}
        {(errorCount > 0 || warningCount > 0) && (
          <button className="flex items-center gap-2 hover:bg-white/10 px-2 py-1 rounded transition-colors">
            {errorCount > 0 && (
              <span className="flex items-center gap-1 text-red-400">
                <AlertTriangle size={12} />
                {errorCount}
              </span>
            )}
            {warningCount > 0 && (
              <span className="flex items-center gap-1 text-yellow-400">
                <AlertTriangle size={12} />
                {warningCount}
              </span>
            )}
            {infoCount > 0 && (
              <span className="flex items-center gap-1 text-blue-400">
                <CheckCircle size={12} />
                {infoCount}
              </span>
            )}
          </button>
        )}

        {/* AI Status */}
        <button className="flex items-center gap-1 hover:bg-white/10 px-2 py-1 rounded transition-colors">
          <Bot size={12} className={
            aiStatus === 'ready' ? 'text-green-400' :
            aiStatus === 'processing' ? 'text-yellow-400' :
            'text-red-400'
          } />
          <span>
            {aiStatus === 'ready' ? 'NeuroX AI Ready' :
             aiStatus === 'processing' ? 'AI Processing...' :
             'AI Error'}
          </span>
          {aiStatus === 'processing' && (
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
          )}
        </button>

        {/* Connection Status */}
        <div className="flex items-center gap-1">
          <Wifi size={12} className={isOnline ? 'text-green-400' : 'text-red-400'} />
          <span>{isOnline ? 'Online' : 'Offline'}</span>
        </div>
      </div>

      {/* Center Section */}
      <div className="flex items-center gap-4">
        {/* System Stats */}
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <Cpu size={12} />
            12%
          </span>
          <span className="flex items-center gap-1">
            <HardDrive size={12} />
            245MB
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* File Info */}
        {activeFile && (
          <>
            <span>{getLanguageDisplayName(activeFile.name)}</span>
            <span>
              Ln {cursorPosition.line}, Col {cursorPosition.column}
            </span>
            <span>UTF-8</span>
            <span>LF</span>
          </>
        )}

        {/* NeuroX Branding */}
        <div className="flex items-center gap-2">
          <span>Vishwakarma Industries • 2025</span>
          <div className="w-px h-4 bg-gray-600" />
          <span className="flex items-center gap-1">
            <Zap size={12} className="text-blue-400" />
            NeuroX v1
          </span>
        </div>

        {/* Settings */}
        <button className="p-1 rounded hover:bg-white/10">
          <Settings size={12} />
        </button>
      </div>
    </div>
  );
};