import { useEffect } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';

interface KeyBindingHandlers {
  onCommandPalette: () => void;
  onQuickOpen: () => void;
  onSave: () => void;
  onSaveAll: () => void;
  onNewFile: () => void;
  onNewFolder: () => void;
  onCloseTab: () => void;
  onToggleTerminal: () => void;
  onToggleSidebar: () => void;
  onToggleAI: () => void;
  onFind: () => void;
  onReplace: () => void;
  onGoToLine: () => void;
  onFormat: () => void;
  onComment: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onRun: () => void;
  onDebug: () => void;
}

export const useKeyBindings = (handlers: KeyBindingHandlers) => {
  // Command Palette
  useHotkeys('ctrl+shift+p, cmd+shift+p', handlers.onCommandPalette, { preventDefault: true });
  
  // Quick Open
  useHotkeys('ctrl+p, cmd+p', handlers.onQuickOpen, { preventDefault: true });
  
  // File Operations
  useHotkeys('ctrl+s, cmd+s', handlers.onSave, { preventDefault: true });
  useHotkeys('ctrl+shift+s, cmd+shift+s', handlers.onSaveAll, { preventDefault: true });
  useHotkeys('ctrl+n, cmd+n', handlers.onNewFile, { preventDefault: true });
  useHotkeys('ctrl+shift+n, cmd+shift+n', handlers.onNewFolder, { preventDefault: true });
  useHotkeys('ctrl+w, cmd+w', handlers.onCloseTab, { preventDefault: true });
  
  // Panel Toggles
  useHotkeys('ctrl+`, cmd+`', handlers.onToggleTerminal, { preventDefault: true });
  useHotkeys('ctrl+b, cmd+b', handlers.onToggleSidebar, { preventDefault: true });
  useHotkeys('ctrl+shift+a, cmd+shift+a', handlers.onToggleAI, { preventDefault: true });
  
  // Search & Navigation
  useHotkeys('ctrl+f, cmd+f', handlers.onFind, { preventDefault: true });
  useHotkeys('ctrl+h, cmd+h', handlers.onReplace, { preventDefault: true });
  useHotkeys('ctrl+g, cmd+g', handlers.onGoToLine, { preventDefault: true });
  
  // Code Operations
  useHotkeys('ctrl+shift+i, cmd+shift+i', handlers.onFormat, { preventDefault: true });
  useHotkeys('ctrl+/, cmd+/', handlers.onComment, { preventDefault: true });
  useHotkeys('ctrl+shift+d, cmd+shift+d', handlers.onDuplicate, { preventDefault: true });
  useHotkeys('delete', handlers.onDelete);
  
  // Execution
  useHotkeys('f5', handlers.onRun, { preventDefault: true });
  useHotkeys('f9', handlers.onDebug, { preventDefault: true });
};