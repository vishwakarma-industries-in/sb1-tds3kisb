import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  Square, 
  SkipForward, 
  SkipBack, 
  RotateCcw,
  Bug,
  Circle,
  Dot,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Settings,
  Target,
  Activity,
  Layers,
  Monitor
} from 'lucide-react';
import { Theme, DebugSession, Breakpoint, Variable, StackFrame } from '../../types';

interface DebugPanelProps {
  theme: Theme;
  session: DebugSession | null;
  onStartDebug: () => void;
  onStopDebug: () => void;
  onPauseDebug: () => void;
  onStepOver: () => void;
  onStepInto: () => void;
  onStepOut: () => void;
  onAddBreakpoint: (file: string, line: number) => void;
  onRemoveBreakpoint: (id: string) => void;
  onToggleBreakpoint: (id: string) => void;
}

export const DebugPanel: React.FC<DebugPanelProps> = ({
  theme,
  session,
  onStartDebug,
  onStopDebug,
  onPauseDebug,
  onStepOver,
  onStepInto,
  onStepOut,
  onAddBreakpoint,
  onRemoveBreakpoint,
  onToggleBreakpoint
}) => {
  const [activeTab, setActiveTab] = useState<'variables' | 'watch' | 'callstack' | 'breakpoints'>('variables');
  const [watchExpressions, setWatchExpressions] = useState<string[]>(['user.name', 'data.length']);
  const [newWatchExpression, setNewWatchExpression] = useState('');

  const mockVariables: Variable[] = [
    { name: 'user', value: '{ id: 1, name: "John Doe", email: "john@example.com" }', type: 'object', scope: 'local' },
    { name: 'count', value: '42', type: 'number', scope: 'local' },
    { name: 'isActive', value: 'true', type: 'boolean', scope: 'local' },
    { name: 'data', value: '[1, 2, 3, 4, 5]', type: 'array', scope: 'global' },
    { name: 'config', value: '{ debug: true, version: "1.0.0" }', type: 'object', scope: 'closure' }
  ];

  const mockCallStack: StackFrame[] = [
    { id: '1', name: 'processUser', file: 'src/user.ts', line: 45, column: 12 },
    { id: '2', name: 'handleRequest', file: 'src/api.ts', line: 23, column: 8 },
    { id: '3', name: 'main', file: 'src/main.ts', line: 15, column: 4 }
  ];

  const mockBreakpoints: Breakpoint[] = [
    { id: '1', file: 'src/user.ts', line: 45, enabled: true, condition: 'user.id > 0' },
    { id: '2', file: 'src/api.ts', line: 23, enabled: true },
    { id: '3', file: 'src/utils.ts', line: 67, enabled: false, condition: 'data.length > 10' }
  ];

  const addWatchExpression = () => {
    if (newWatchExpression.trim()) {
      setWatchExpressions([...watchExpressions, newWatchExpression.trim()]);
      setNewWatchExpression('');
    }
  };

  const removeWatchExpression = (index: number) => {
    setWatchExpressions(watchExpressions.filter((_, i) => i !== index));
  };

  const renderVariables = () => (
    <div className="space-y-1">
      {mockVariables.map((variable, index) => (
        <div key={index} className="flex items-center gap-2 p-2 hover:bg-white/5 rounded">
          <div className={`w-2 h-2 rounded-full ${
            variable.scope === 'local' ? 'bg-blue-400' :
            variable.scope === 'global' ? 'bg-green-400' :
            'bg-purple-400'
          }`} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{variable.name}</span>
              <span className="text-xs px-1 rounded" style={{ 
                backgroundColor: theme.colors.accent + '20',
                color: theme.colors.accent 
              }}>
                {variable.type}
              </span>
            </div>
            <div className="text-xs truncate" style={{ color: theme.colors.textSecondary }}>
              {variable.value}
            </div>
          </div>
          <button className="p-1 rounded hover:bg-white/10">
            <Eye size={12} />
          </button>
        </div>
      ))}
    </div>
  );

  const renderWatch = () => (
    <div className="space-y-1">
      {watchExpressions.map((expression, index) => (
        <div key={index} className="flex items-center gap-2 p-2 hover:bg-white/5 rounded">
          <Eye size={14} className="text-blue-400" />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium">{expression}</div>
            <div className="text-xs" style={{ color: theme.colors.textSecondary }}>
              Evaluating...
            </div>
          </div>
          <button
            onClick={() => removeWatchExpression(index)}
            className="p-1 rounded hover:bg-white/10 text-red-400"
          >
            <Trash2 size={12} />
          </button>
        </div>
      ))}
      
      <div className="flex gap-2 p-2">
        <input
          type="text"
          value={newWatchExpression}
          onChange={(e) => setNewWatchExpression(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addWatchExpression()}
          placeholder="Add watch expression..."
          className="flex-1 bg-white/10 border border-transparent rounded px-2 py-1 text-sm outline-none focus:border-blue-400"
        />
        <button
          onClick={addWatchExpression}
          className="p-1 rounded hover:bg-white/10"
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );

  const renderCallStack = () => (
    <div className="space-y-1">
      {mockCallStack.map((frame, index) => (
        <div key={frame.id} className="p-2 hover:bg-white/5 rounded cursor-pointer">
          <div className="flex items-center gap-2">
            <span className="text-xs w-4 text-center" style={{ color: theme.colors.textSecondary }}>
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium">{frame.name}</div>
              <div className="text-xs" style={{ color: theme.colors.textSecondary }}>
                {frame.file}:{frame.line}:{frame.column}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderBreakpoints = () => (
    <div className="space-y-1">
      {mockBreakpoints.map((breakpoint) => (
        <div key={breakpoint.id} className="flex items-center gap-2 p-2 hover:bg-white/5 rounded">
          <button
            onClick={() => onToggleBreakpoint(breakpoint.id)}
            className={`w-3 h-3 rounded-full border-2 ${
              breakpoint.enabled 
                ? 'bg-red-500 border-red-500' 
                : 'border-gray-400'
            }`}
          />
          <div className="flex-1 min-w-0">
            <div className="text-sm">{breakpoint.file.split('/').pop()}</div>
            <div className="text-xs" style={{ color: theme.colors.textSecondary }}>
              Line {breakpoint.line}
              {breakpoint.condition && ` • ${breakpoint.condition}`}
            </div>
          </div>
          <button
            onClick={() => onRemoveBreakpoint(breakpoint.id)}
            className="p-1 rounded hover:bg-white/10 text-red-400"
          >
            <Trash2 size={12} />
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Debug Controls */}
      <div className="p-3 border-b" style={{ borderColor: theme.colors.border }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Bug size={16} className="text-red-400" />
            <span className="font-medium text-sm">DEBUG CONSOLE</span>
            {session && (
              <span className={`text-xs px-2 py-1 rounded ${
                session.status === 'running' ? 'bg-green-500/20 text-green-400' :
                session.status === 'paused' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-gray-500/20 text-gray-400'
              }`}>
                {session.status.toUpperCase()}
              </span>
            )}
          </div>
        </div>

        {/* Debug Controls */}
        <div className="flex items-center gap-2">
          {!session ? (
            <button
              onClick={onStartDebug}
              className="flex items-center gap-2 px-3 py-1.5 bg-green-500 hover:bg-green-600 rounded text-sm transition-colors"
            >
              <Play size={14} />
              Start Debugging
            </button>
          ) : (
            <>
              {session.status === 'running' ? (
                <button
                  onClick={onPauseDebug}
                  className="p-1.5 rounded hover:bg-white/10"
                  title="Pause"
                >
                  <Pause size={14} />
                </button>
              ) : (
                <button
                  onClick={onStartDebug}
                  className="p-1.5 rounded hover:bg-white/10"
                  title="Continue"
                >
                  <Play size={14} />
                </button>
              )}
              
              <button
                onClick={onStopDebug}
                className="p-1.5 rounded hover:bg-white/10"
                title="Stop"
              >
                <Square size={14} />
              </button>
              
              <div className="w-px h-6 bg-gray-600 mx-1" />
              
              <button
                onClick={onStepOver}
                className="p-1.5 rounded hover:bg-white/10"
                title="Step Over"
              >
                <SkipForward size={14} />
              </button>
              
              <button
                onClick={onStepInto}
                className="p-1.5 rounded hover:bg-white/10"
                title="Step Into"
              >
                <Target size={14} />
              </button>
              
              <button
                onClick={onStepOut}
                className="p-1.5 rounded hover:bg-white/10"
                title="Step Out"
              >
                <SkipBack size={14} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Debug Tabs */}
      <div className="border-b" style={{ borderColor: theme.colors.border }}>
        <div className="flex">
          {[
            { id: 'variables', label: 'Variables', icon: <Layers size={12} /> },
            { id: 'watch', label: 'Watch', icon: <Eye size={12} /> },
            { id: 'callstack', label: 'Call Stack', icon: <Activity size={12} /> },
            { id: 'breakpoints', label: 'Breakpoints', icon: <Circle size={12} /> }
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

      {/* Debug Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {activeTab === 'variables' && renderVariables()}
        {activeTab === 'watch' && renderWatch()}
        {activeTab === 'callstack' && renderCallStack()}
        {activeTab === 'breakpoints' && renderBreakpoints()}
      </div>
    </div>
  );
};