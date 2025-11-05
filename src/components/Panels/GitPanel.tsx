import React, { useState } from 'react';
import { 
  GitBranch, 
  GitCommit, 
  GitMerge, 
  GitPullRequest, 
  Plus, 
  Minus,
  RotateCcw,
  Upload,
  Download,
  Clock,
  User,
  Hash,
  CheckCircle,
  AlertCircle,
  XCircle,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { Theme, GitStatus } from '../../types';

interface GitPanelProps {
  theme: Theme;
  gitStatus: GitStatus;
  onCommit: (message: string, files: string[]) => void;
  onPush: () => void;
  onPull: () => void;
  onStageFile: (file: string) => void;
  onUnstageFile: (file: string) => void;
  onDiscardChanges: (file: string) => void;
}

export const GitPanel: React.FC<GitPanelProps> = ({
  theme,
  gitStatus,
  onCommit,
  onPush,
  onPull,
  onStageFile,
  onUnstageFile,
  onDiscardChanges
}) => {
  const [commitMessage, setCommitMessage] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'changes' | 'history' | 'branches'>('changes');

  const mockCommitHistory = [
    {
      id: 'abc123',
      message: 'feat: Add AI-powered code completion',
      author: 'Abhishek Vishwakarma',
      date: new Date('2025-01-15T10:30:00'),
      hash: 'abc123def',
      files: ['src/ai/completion.ts', 'src/editor/monaco.tsx']
    },
    {
      id: 'def456',
      message: 'fix: Resolve terminal command execution bug',
      author: 'Abhishek Vishwakarma',
      date: new Date('2025-01-15T09:15:00'),
      hash: 'def456ghi',
      files: ['src/terminal/terminal.tsx']
    },
    {
      id: 'ghi789',
      message: 'docs: Update README with new features',
      author: 'Abhishek Vishwakarma',
      date: new Date('2025-01-14T16:45:00'),
      hash: 'ghi789jkl',
      files: ['README.md']
    }
  ];

  const mockBranches = [
    { name: 'main', current: true, ahead: 3, behind: 0 },
    { name: 'feature/ai-improvements', current: false, ahead: 5, behind: 2 },
    { name: 'hotfix/terminal-bug', current: false, ahead: 1, behind: 0 }
  ];

  const allChangedFiles = [
    ...gitStatus.modified.map(f => ({ file: f, status: 'modified' as const })),
    ...gitStatus.added.map(f => ({ file: f, status: 'added' as const })),
    ...gitStatus.deleted.map(f => ({ file: f, status: 'deleted' as const })),
    ...gitStatus.untracked.map(f => ({ file: f, status: 'untracked' as const }))
  ];

  const getFileStatusIcon = (status: string) => {
    switch (status) {
      case 'modified':
        return <Edit size={12} className="text-yellow-400" />;
      case 'added':
        return <Plus size={12} className="text-green-400" />;
      case 'deleted':
        return <Minus size={12} className="text-red-400" />;
      case 'untracked':
        return <AlertCircle size={12} className="text-blue-400" />;
      default:
        return <CheckCircle size={12} className="text-gray-400" />;
    }
  };

  const handleCommit = () => {
    if (!commitMessage.trim() || selectedFiles.length === 0) return;
    
    onCommit(commitMessage, selectedFiles);
    setCommitMessage('');
    setSelectedFiles([]);
  };

  const toggleFileSelection = (file: string) => {
    setSelectedFiles(prev => 
      prev.includes(file) 
        ? prev.filter(f => f !== file)
        : [...prev, file]
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b" style={{ borderColor: theme.colors.border }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <GitBranch size={16} className="text-orange-400" />
            <span className="font-medium text-sm">SOURCE CONTROL</span>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={onPull}
              className="p-1 rounded hover:bg-white/10"
              title="Pull"
            >
              <Download size={14} />
            </button>
            <button
              onClick={onPush}
              className="p-1 rounded hover:bg-white/10"
              title="Push"
            >
              <Upload size={14} />
            </button>
            <button className="p-1 rounded hover:bg-white/10" title="Refresh">
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* Branch Info */}
        <div className="flex items-center gap-2 text-sm mb-3">
          <GitBranch size={14} />
          <span>{gitStatus.branch}</span>
          {gitStatus.ahead > 0 && (
            <span className="text-xs bg-green-500/20 text-green-400 px-1 rounded">
              {gitStatus.ahead}↑
            </span>
          )}
          {gitStatus.behind > 0 && (
            <span className="text-xs bg-red-500/20 text-red-400 px-1 rounded">
              {gitStatus.behind}↓
            </span>
          )}
        </div>

        {/* Tabs */}
        <div className="flex border-b" style={{ borderColor: theme.colors.border }}>
          {[
            { id: 'changes', label: 'Changes', icon: <Edit size={12} /> },
            { id: 'history', label: 'History', icon: <Clock size={12} /> },
            { id: 'branches', label: 'Branches', icon: <GitBranch size={12} /> }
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

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'changes' && (
          <div className="p-3">
            {/* Commit Input */}
            <div className="mb-4">
              <textarea
                value={commitMessage}
                onChange={(e) => setCommitMessage(e.target.value)}
                placeholder="Commit message (Ctrl+Enter to commit)"
                className="w-full p-2 bg-white/10 border border-transparent rounded text-sm outline-none focus:border-blue-400 resize-none"
                rows={3}
                onKeyDown={(e) => {
                  if (e.ctrlKey && e.key === 'Enter') {
                    handleCommit();
                  }
                }}
              />
              
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs" style={{ color: theme.colors.textSecondary }}>
                  {selectedFiles.length} of {allChangedFiles.length} files selected
                </span>
                <button
                  onClick={handleCommit}
                  disabled={!commitMessage.trim() || selectedFiles.length === 0}
                  className="px-3 py-1 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 rounded text-xs transition-colors"
                >
                  Commit
                </button>
              </div>
            </div>

            {/* Changed Files */}
            <div className="space-y-1">
              <div className="text-xs font-medium mb-2" style={{ color: theme.colors.textSecondary }}>
                CHANGES ({allChangedFiles.length})
              </div>
              
              {allChangedFiles.map(({ file, status }, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-2 p-2 rounded hover:bg-white/5 cursor-pointer ${
                    selectedFiles.includes(file) ? 'bg-blue-500/20' : ''
                  }`}
                  onClick={() => toggleFileSelection(file)}
                >
                  <input
                    type="checkbox"
                    checked={selectedFiles.includes(file)}
                    onChange={() => toggleFileSelection(file)}
                    className="w-3 h-3"
                  />
                  
                  {getFileStatusIcon(status)}
                  
                  <span className="flex-1 text-sm truncate">{file}</span>
                  
                  <span className="text-xs px-1 rounded" style={{ 
                    backgroundColor: 
                      status === 'modified' ? theme.colors.warning + '20' :
                      status === 'added' ? theme.colors.success + '20' :
                      status === 'deleted' ? theme.colors.error + '20' :
                      theme.colors.info + '20',
                    color: 
                      status === 'modified' ? theme.colors.warning :
                      status === 'added' ? theme.colors.success :
                      status === 'deleted' ? theme.colors.error :
                      theme.colors.info
                  }}>
                    {status.charAt(0).toUpperCase()}
                  </span>
                  
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onStageFile(file);
                      }}
                      className="p-1 rounded hover:bg-white/10"
                      title="Stage"
                    >
                      <Plus size={10} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDiscardChanges(file);
                      }}
                      className="p-1 rounded hover:bg-white/10 text-red-400"
                      title="Discard"
                    >
                      <XCircle size={10} />
                    </button>
                  </div>
                </div>
              ))}
              
              {allChangedFiles.length === 0 && (
                <div className="text-center py-8" style={{ color: theme.colors.textSecondary }}>
                  <CheckCircle size={24} className="mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No changes</p>
                  <p className="text-xs">Your working tree is clean</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="p-3 space-y-3">
            {mockCommitHistory.map(commit => (
              <div
                key={commit.id}
                className="p-3 bg-white/5 rounded border border-white/10 hover:border-blue-400/50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <GitCommit size={16} className="text-blue-400 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm mb-1">{commit.message}</div>
                    <div className="flex items-center gap-3 text-xs" style={{ color: theme.colors.textSecondary }}>
                      <span className="flex items-center gap-1">
                        <User size={10} />
                        {commit.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={10} />
                        {commit.date.toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Hash size={10} />
                        {commit.hash.substring(0, 7)}
                      </span>
                    </div>
                    <div className="text-xs mt-1" style={{ color: theme.colors.textSecondary }}>
                      {commit.files.length} file(s) changed
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'branches' && (
          <div className="p-3 space-y-2">
            {mockBranches.map(branch => (
              <div
                key={branch.name}
                className={`flex items-center gap-2 p-2 rounded hover:bg-white/5 cursor-pointer ${
                  branch.current ? 'bg-blue-500/20' : ''
                }`}
              >
                <GitBranch size={14} className={branch.current ? 'text-blue-400' : 'text-gray-400'} />
                <span className={`flex-1 text-sm ${branch.current ? 'font-medium' : ''}`}>
                  {branch.name}
                </span>
                
                {branch.ahead > 0 && (
                  <span className="text-xs bg-green-500/20 text-green-400 px-1 rounded">
                    {branch.ahead}↑
                  </span>
                )}
                {branch.behind > 0 && (
                  <span className="text-xs bg-red-500/20 text-red-400 px-1 rounded">
                    {branch.behind}↓
                  </span>
                )}
                
                {branch.current && (
                  <CheckCircle size={12} className="text-green-400" />
                )}
              </div>
            ))}
            
            <button className="w-full flex items-center gap-2 p-2 border border-dashed border-gray-600 rounded hover:border-blue-400 transition-colors">
              <Plus size={14} />
              <span className="text-sm">Create new branch</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};