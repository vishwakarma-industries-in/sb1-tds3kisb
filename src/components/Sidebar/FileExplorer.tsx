import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Folder, 
  FolderOpen, 
  ChevronDown, 
  ChevronRight, 
  Plus, 
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Copy,
  Download,
  Upload,
  RefreshCw,
  GitBranch,
  FileCode,
  Image,
  FileVideo,
  FileAudio,
  Archive,
  Database
} from 'lucide-react';
import { FileNode, Theme } from '../../types';

interface FileExplorerProps {
  files: FileNode[];
  activeFile: FileNode | null;
  theme: Theme;
  onFileSelect: (file: FileNode) => void;
  onFileCreate: (parentId: string, name: string, type: 'file' | 'folder') => void;
  onFileDelete: (fileId: string) => void;
  onFileRename: (fileId: string, newName: string) => void;
  onFolderToggle: (folderId: string) => void;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({
  files,
  activeFile,
  theme,
  onFileSelect,
  onFileCreate,
  onFileDelete,
  onFileRename,
  onFolderToggle
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; file: FileNode } | null>(null);
  const [renamingFile, setRenamingFile] = useState<string | null>(null);
  const [newFileName, setNewFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getFileIcon = (file: FileNode) => {
    if (file.type === 'folder') {
      return file.expanded ? <FolderOpen size={16} className="text-blue-400" /> : <Folder size={16} className="text-blue-400" />;
    }

    const ext = file.name.split('.').pop()?.toLowerCase();
    const iconMap: { [key: string]: JSX.Element } = {
      'js': <FileCode size={16} className="text-yellow-400" />,
      'jsx': <FileCode size={16} className="text-blue-400" />,
      'ts': <FileCode size={16} className="text-blue-500" />,
      'tsx': <FileCode size={16} className="text-blue-500" />,
      'py': <FileCode size={16} className="text-green-400" />,
      'cpp': <FileCode size={16} className="text-blue-600" />,
      'c': <FileCode size={16} className="text-blue-600" />,
      'rs': <FileCode size={16} className="text-orange-500" />,
      'go': <FileCode size={16} className="text-cyan-400" />,
      'java': <FileCode size={16} className="text-red-500" />,
      'html': <FileCode size={16} className="text-orange-400" />,
      'css': <FileCode size={16} className="text-blue-400" />,
      'json': <FileCode size={16} className="text-yellow-500" />,
      'md': <FileText size={16} className="text-gray-400" />,
      'png': <Image size={16} className="text-purple-400" />,
      'jpg': <Image size={16} className="text-purple-400" />,
      'jpeg': <Image size={16} className="text-purple-400" />,
      'gif': <Image size={16} className="text-purple-400" />,
      'svg': <Image size={16} className="text-purple-400" />,
      'mp4': <FileVideo size={16} className="text-red-400" />,
      'mp3': <FileAudio size={16} className="text-green-400" />,
      'wav': <FileAudio size={16} className="text-green-400" />,
      'zip': <Archive size={16} className="text-gray-400" />,
      'sql': <Database size={16} className="text-blue-400" />
    };

    return iconMap[ext || ''] || <FileText size={16} className="text-gray-400" />;
  };

  const filterFiles = (files: FileNode[], term: string): FileNode[] => {
    if (!term) return files;
    
    return files.filter(file => {
      if (file.name.toLowerCase().includes(term.toLowerCase())) {
        return true;
      }
      if (file.children) {
        const filteredChildren = filterFiles(file.children, term);
        return filteredChildren.length > 0;
      }
      return false;
    }).map(file => ({
      ...file,
      children: file.children ? filterFiles(file.children, term) : undefined
    }));
  };

  const handleContextMenu = (e: React.MouseEvent, file: FileNode) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, file });
  };

  const handleRename = (file: FileNode) => {
    setRenamingFile(file.id);
    setNewFileName(file.name);
    setContextMenu(null);
  };

  const confirmRename = () => {
    if (renamingFile && newFileName.trim()) {
      onFileRename(renamingFile, newFileName.trim());
    }
    setRenamingFile(null);
    setNewFileName('');
  };

  const renderFileTree = (files: FileNode[], depth = 0) => {
    const filteredFiles = filterFiles(files, searchTerm);
    
    return filteredFiles.map(file => (
      <div key={file.id}>
        <div
          className={`flex items-center gap-2 px-2 py-1 hover:bg-white/10 cursor-pointer transition-all duration-200 group ${
            activeFile?.id === file.id ? 'bg-blue-500/20 border-r-2 border-blue-400' : ''
          }`}
          style={{ paddingLeft: `${8 + depth * 16}px` }}
          onClick={() => {
            if (file.type === 'folder') {
              onFolderToggle(file.id);
            } else {
              onFileSelect(file);
            }
          }}
          onContextMenu={(e) => handleContextMenu(e, file)}
        >
          {file.type === 'folder' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFolderToggle(file.id);
              }}
              className="p-0.5 rounded hover:bg-white/20"
            >
              {file.expanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            </button>
          )}
          
          {file.type === 'file' && <div className="w-4" />}
          
          {getFileIcon(file)}
          
          {renamingFile === file.id ? (
            <input
              ref={fileInputRef}
              type="text"
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              onBlur={confirmRename}
              onKeyDown={(e) => {
                if (e.key === 'Enter') confirmRename();
                if (e.key === 'Escape') {
                  setRenamingFile(null);
                  setNewFileName('');
                }
              }}
              className="flex-1 bg-transparent border border-blue-400 rounded px-1 text-sm outline-none"
              autoFocus
            />
          ) : (
            <span className={`text-sm flex-1 ${file.modified ? 'text-orange-400' : ''}`}>
              {file.name}
              {file.modified && <span className="ml-1">●</span>}
            </span>
          )}

          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
            {file.type === 'folder' && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onFileCreate(file.id, 'new-file.txt', 'file');
                }}
                className="p-1 rounded hover:bg-white/20"
                title="New File"
              >
                <Plus size={12} />
              </button>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleContextMenu(e, file);
              }}
              className="p-1 rounded hover:bg-white/20"
            >
              <MoreHorizontal size={12} />
            </button>
          </div>
        </div>
        
        {file.expanded && file.children && (
          <div>
            {renderFileTree(file.children, depth + 1)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-3 border-b" style={{ borderColor: theme.colors.border }}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-sm">EXPLORER</h3>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onFileCreate('root', 'new-file.txt', 'file')}
              className="p-1 rounded hover:bg-white/10"
              title="New File"
            >
              <Plus size={14} />
            </button>
            <button
              onClick={() => onFileCreate('root', 'new-folder', 'folder')}
              className="p-1 rounded hover:bg-white/10"
              title="New Folder"
            >
              <Folder size={14} />
            </button>
            <button className="p-1 rounded hover:bg-white/10" title="Refresh">
              <RefreshCw size={14} />
            </button>
          </div>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search size={14} className="absolute left-2 top-2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search files..."
            className="w-full pl-8 pr-3 py-1.5 bg-white/10 border border-transparent rounded text-sm outline-none focus:border-blue-400"
          />
        </div>
      </div>
      
      {/* File Tree */}
      <div className="flex-1 overflow-y-auto">
        {renderFileTree(files)}
      </div>

      {/* Git Status */}
      <div className="p-3 border-t space-y-2" style={{ borderColor: theme.colors.border }}>
        <div className="flex items-center gap-2 text-sm" style={{ color: theme.colors.textSecondary }}>
          <GitBranch size={14} />
          <span>main</span>
          <span className="text-xs bg-green-500/20 text-green-400 px-1 rounded">3↑</span>
        </div>
        <div className="text-xs" style={{ color: theme.colors.textSecondary }}>
          2 files modified • 1 untracked
        </div>
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <div
          className="fixed z-50 bg-gray-800 border border-gray-600 rounded-lg shadow-xl py-1 min-w-48"
          style={{
            left: contextMenu.x,
            top: contextMenu.y,
            backgroundColor: theme.colors.sidebar,
            borderColor: theme.colors.border
          }}
          onMouseLeave={() => setContextMenu(null)}
        >
          <button
            onClick={() => handleRename(contextMenu.file)}
            className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/10 text-sm"
          >
            <Edit size={14} />
            Rename
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(contextMenu.file.path);
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/10 text-sm"
          >
            <Copy size={14} />
            Copy Path
          </button>
          <hr className="my-1" style={{ borderColor: theme.colors.border }} />
          <button
            onClick={() => {
              onFileDelete(contextMenu.file.id);
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-2 hover:bg-red-500/20 text-red-400 text-sm"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      )}
    </div>
  );
};