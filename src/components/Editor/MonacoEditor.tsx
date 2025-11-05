import React, { useRef, useEffect, useState } from 'react';
import Editor, { Monaco } from '@monaco-editor/react';
import { FileNode, Theme, AISuggestion } from '../../types';

interface MonacoEditorProps {
  file: FileNode;
  theme: Theme;
  onChange: (value: string) => void;
  onCursorChange: (line: number, column: number) => void;
  aiSuggestions: AISuggestion[];
  onAcceptSuggestion: (suggestion: AISuggestion) => void;
}

export const MonacoEditor: React.FC<MonacoEditorProps> = ({
  file,
  theme,
  onChange,
  onCursorChange,
  aiSuggestions,
  onAcceptSuggestion
}) => {
  const editorRef = useRef<any>(null);
  const monacoRef = useRef<Monaco | null>(null);
  const [decorations, setDecorations] = useState<string[]>([]);

  const handleEditorDidMount = (editor: any, monaco: Monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    // Configure AI autocomplete
    monaco.languages.registerCompletionItemProvider('*', {
      provideCompletionItems: (model, position) => {
        const suggestions = aiSuggestions.map(suggestion => ({
          label: suggestion.title,
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: suggestion.code,
          documentation: suggestion.description,
          range: {
            startLineNumber: position.lineNumber,
            endLineNumber: position.lineNumber,
            startColumn: position.column,
            endColumn: position.column
          }
        }));

        return { suggestions };
      }
    });

    // Configure hover provider for AI explanations
    monaco.languages.registerHoverProvider('*', {
      provideHover: (model, position) => {
        const word = model.getWordAtPosition(position);
        if (!word) return null;

        return {
          range: new monaco.Range(
            position.lineNumber,
            word.startColumn,
            position.lineNumber,
            word.endColumn
          ),
          contents: [
            { value: `**${word.word}**` },
            { value: 'AI Analysis: This appears to be a variable/function. Click for detailed explanation.' }
          ]
        };
      }
    });

    // Configure code actions for AI suggestions
    monaco.languages.registerCodeActionProvider('*', {
      provideCodeActions: (model, range, context) => {
        const actions = [
          {
            title: '🧠 AI: Explain this code',
            kind: 'quickfix',
            edit: {
              edits: []
            },
            command: {
              id: 'ai.explain',
              title: 'Explain Code'
            }
          },
          {
            title: '🔧 AI: Refactor this code',
            kind: 'refactor',
            edit: {
              edits: []
            },
            command: {
              id: 'ai.refactor',
              title: 'Refactor Code'
            }
          },
          {
            title: '🧪 AI: Generate tests',
            kind: 'source',
            edit: {
              edits: []
            },
            command: {
              id: 'ai.generateTests',
              title: 'Generate Tests'
            }
          }
        ];

        return {
          actions,
          dispose: () => {}
        };
      }
    });

    // Cursor position tracking
    editor.onDidChangeCursorPosition((e: any) => {
      onCursorChange(e.position.lineNumber, e.position.column);
    });

    // AI error decorations
    updateErrorDecorations();
  };

  const updateErrorDecorations = () => {
    if (!editorRef.current || !monacoRef.current) return;

    const newDecorations = aiSuggestions
      .filter(s => s.type === 'fix' && s.line)
      .map(suggestion => ({
        range: new monacoRef.current!.Range(
          suggestion.line!,
          1,
          suggestion.line!,
          1
        ),
        options: {
          isWholeLine: true,
          className: 'ai-error-line',
          glyphMarginClassName: 'ai-error-glyph',
          hoverMessage: {
            value: `**AI Fix Available**: ${suggestion.description}`
          }
        }
      }));

    const decorationIds = editorRef.current.deltaDecorations(decorations, newDecorations);
    setDecorations(decorationIds);
  };

  useEffect(() => {
    updateErrorDecorations();
  }, [aiSuggestions]);

  const getLanguageFromFile = (fileName: string): string => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    const languageMap: { [key: string]: string } = {
      'js': 'javascript',
      'jsx': 'javascript',
      'ts': 'typescript',
      'tsx': 'typescript',
      'py': 'python',
      'cpp': 'cpp',
      'c': 'c',
      'h': 'c',
      'hpp': 'cpp',
      'rs': 'rust',
      'go': 'go',
      'java': 'java',
      'cs': 'csharp',
      'php': 'php',
      'rb': 'ruby',
      'swift': 'swift',
      'kt': 'kotlin',
      'scala': 'scala',
      'html': 'html',
      'css': 'css',
      'scss': 'scss',
      'sass': 'sass',
      'less': 'less',
      'json': 'json',
      'xml': 'xml',
      'yaml': 'yaml',
      'yml': 'yaml',
      'md': 'markdown',
      'sql': 'sql',
      'sh': 'shell',
      'bash': 'shell',
      'zsh': 'shell',
      'fish': 'shell',
      'ps1': 'powershell',
      'dockerfile': 'dockerfile',
      'r': 'r',
      'matlab': 'matlab',
      'lua': 'lua',
      'perl': 'perl',
      'vim': 'vim'
    };
    return languageMap[ext || ''] || 'plaintext';
  };

  const editorOptions = {
    minimap: { enabled: true },
    fontSize: 14,
    fontFamily: 'JetBrains Mono, Fira Code, Monaco, Consolas, monospace',
    lineNumbers: 'on' as const,
    renderWhitespace: 'selection' as const,
    wordWrap: 'on' as const,
    automaticLayout: true,
    scrollBeyondLastLine: false,
    smoothScrolling: true,
    cursorBlinking: 'smooth' as const,
    cursorSmoothCaretAnimation: 'on' as const,
    renderLineHighlight: 'all' as const,
    selectOnLineNumbers: true,
    roundedSelection: false,
    readOnly: false,
    cursorStyle: 'line' as const,
    mouseWheelZoom: true,
    quickSuggestions: {
      other: true,
      comments: true,
      strings: true
    },
    suggestOnTriggerCharacters: true,
    acceptSuggestionOnEnter: 'on' as const,
    tabCompletion: 'on' as const,
    wordBasedSuggestions: 'matchingDocuments' as const,
    parameterHints: {
      enabled: true
    },
    autoIndent: 'full' as const,
    formatOnPaste: true,
    formatOnType: true,
    folding: true,
    foldingStrategy: 'auto' as const,
    showFoldingControls: 'always' as const,
    bracketPairColorization: {
      enabled: true
    },
    guides: {
      bracketPairs: true,
      indentation: true
    }
  };

  return (
    <div className="h-full relative">
      <Editor
        height="100%"
        language={getLanguageFromFile(file.name)}
        value={file.content || ''}
        onChange={(value) => onChange(value || '')}
        onMount={handleEditorDidMount}
        theme={theme.type === 'dark' ? 'vs-dark' : 'light'}
        options={editorOptions}
      />
      
      {/* AI Inline Suggestions Overlay */}
      <div className="absolute top-0 right-0 p-4 pointer-events-none">
        {aiSuggestions.length > 0 && (
          <div 
            className="bg-blue-500/90 text-white px-3 py-2 rounded-lg shadow-lg pointer-events-auto cursor-pointer"
            onClick={() => onAcceptSuggestion(aiSuggestions[0])}
          >
            <div className="text-xs font-medium">AI Suggestion</div>
            <div className="text-sm">{aiSuggestions[0].title}</div>
            <div className="text-xs opacity-80 mt-1">Press Tab to accept</div>
          </div>
        )}
      </div>
    </div>
  );
};