export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  path: string;
  children?: FileNode[];
  content?: string;
  language?: string;
  expanded?: boolean;
  modified?: boolean;
  size?: number;
  lastModified?: Date;
}

export interface AIMessage {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  codeSnippet?: string;
  language?: string;
  suggestions?: AISuggestion[];
}

export interface AISuggestion {
  id: string;
  type: 'fix' | 'refactor' | 'optimize' | 'test' | 'docs';
  title: string;
  description: string;
  code: string;
  line?: number;
  column?: number;
}

export interface Theme {
  name: string;
  type: 'dark' | 'light';
  colors: {
    bg: string;
    sidebar: string;
    editor: string;
    text: string;
    textSecondary: string;
    border: string;
    accent: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    selection: string;
    lineNumber: string;
    keyword: string;
    string: string;
    comment: string;
    function: string;
    variable: string;
  };
}

export interface Extension {
  id: string;
  name: string;
  version: string;
  description: string;
  author: string;
  icon: string;
  enabled: boolean;
  category: 'theme' | 'language' | 'tool' | 'ai' | 'productivity';
  downloads: number;
  rating: number;
}

export interface DebugSession {
  id: string;
  name: string;
  status: 'running' | 'paused' | 'stopped';
  breakpoints: Breakpoint[];
  variables: Variable[];
  callStack: StackFrame[];
}

export interface Breakpoint {
  id: string;
  file: string;
  line: number;
  enabled: boolean;
  condition?: string;
}

export interface Variable {
  name: string;
  value: string;
  type: string;
  scope: 'local' | 'global' | 'closure';
}

export interface StackFrame {
  id: string;
  name: string;
  file: string;
  line: number;
  column: number;
}

export interface GitStatus {
  branch: string;
  ahead: number;
  behind: number;
  modified: string[];
  added: string[];
  deleted: string[];
  untracked: string[];
}

export interface SearchResult {
  file: string;
  line: number;
  column: number;
  text: string;
  context: string;
}

export interface Symbol {
  name: string;
  kind: 'function' | 'class' | 'variable' | 'interface' | 'enum';
  file: string;
  line: number;
  column: number;
}

export interface Task {
  id: string;
  name: string;
  command: string;
  group: 'build' | 'test' | 'run' | 'deploy';
  isBackground: boolean;
  problemMatcher?: string;
}

export interface Problem {
  id: string;
  file: string;
  line: number;
  column: number;
  severity: 'error' | 'warning' | 'info';
  message: string;
  source: string;
  code?: string;
}

export interface Snippet {
  id: string;
  name: string;
  prefix: string;
  body: string[];
  description: string;
  scope: string[];
}

export interface KeyBinding {
  key: string;
  command: string;
  when?: string;
  args?: any;
}

export interface WorkspaceSettings {
  theme: string;
  fontSize: number;
  fontFamily: string;
  tabSize: number;
  insertSpaces: boolean;
  wordWrap: boolean;
  minimap: boolean;
  lineNumbers: boolean;
  autoSave: boolean;
  formatOnSave: boolean;
  aiEnabled: boolean;
  aiModel: string;
  telemetry: boolean;
}