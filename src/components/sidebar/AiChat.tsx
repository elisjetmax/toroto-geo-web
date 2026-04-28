import { useRef, useState, useEffect, Fragment } from 'react';
import { PaperAirplaneIcon, SparklesIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/solid';
import { useAiStore } from '../../stores/aiStore';
import { useMapStore } from '../../stores/mapStore';

const EXAMPLE_QUESTIONS = [
  '¿Cuántas intervenciones hay por estado?',
  '¿Qué subtipos hay en cada región?',
  '¿Cuál es el rendimiento de los operadores?',
  '¿Cuáles están en progreso en la región norte?',
  '¿Cuál es la intervención más cercana a 20.701, -103.321?',
];

function formatContent(text: string) {
  return text.split('\n').map((line, i) => {
    const isBullet = /^\*\s+/.test(line);
    const content = isBullet ? line.replace(/^\*\s+/, '') : line;
    const parts = content.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
      part.startsWith('**') && part.endsWith('**')
        ? <strong key={j} className="text-gray-100 font-semibold">{part.slice(2, -2)}</strong>
        : <Fragment key={j}>{part}</Fragment>
    );
    if (isBullet) return <div key={i} className="flex gap-1.5 mt-0.5"><span className="text-emerald-500 mt-0.5 shrink-0">•</span><span>{parts}</span></div>;
    if (line.trim() === '') return <div key={i} className="h-1.5" />;
    return <div key={i}>{parts}</div>;
  });
}

export default function AiChat() {
  const { messages, loading, sendMessage, clearMessages } = useAiStore();
  const { aiHighlight, clearAiHighlight } = useMapStore();
  const [input, setInput] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const helpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!showHelp) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (helpRef.current && !helpRef.current.contains(e.target as Node)) {
        setShowHelp(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showHelp]);

  const handleSend = async (question?: string) => {
    const q = (question ?? input).trim();
    if (!q || loading) return;
    setInput('');
    setShowHelp(false);
    await sendMessage(q);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-800">
          <div className="flex items-center gap-1.5">
            <SparklesIcon className="w-3.5 h-3.5 text-emerald-400" />
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Toroto IA</p>
            <div className="relative" ref={helpRef}>
              <button
                onClick={() => setShowHelp((v) => !v)}
                className="text-gray-600 hover:text-gray-400 transition-colors"
                title="Ejemplos de preguntas"
              >
                <QuestionMarkCircleIcon className="w-3.5 h-3.5" />
              </button>
              {showHelp && (
                <div className="absolute top-full left-0 mt-1.5 w-64 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden">
                  <p className="px-3 py-2 text-[10px] text-gray-500 uppercase tracking-wider border-b border-gray-800">
                    Puedes preguntar...
                  </p>
                  {EXAMPLE_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => void handleSend(q)}
                      className="w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-gray-800 hover:text-white transition-colors border-b border-gray-800/50 last:border-0"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {aiHighlight && (
              <span className="flex items-center gap-1 ml-1 text-[10px] bg-emerald-900/60 text-emerald-400 px-1.5 py-0.5 rounded-full border border-emerald-700/50">
                📍 {aiHighlight.length}
                <button onClick={clearAiHighlight} className="hover:text-white transition-colors leading-none">✕</button>
              </span>
            )}
          </div>
          {messages.length > 0 && (
            <button onClick={clearMessages} className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              Limpiar
            </button>
          )}
        </div>
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2 min-h-0">
        {messages.length === 0 && (
          <div className="pt-4 px-1 space-y-2">
            <p className="text-gray-600 text-xs text-center">
              Pregunta sobre las intervenciones...
            </p>
            <p className="text-gray-700 text-[10px] text-center leading-relaxed">
              Respuestas generadas por IA · puede cometer errores · no usar como fuente oficial
            </p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] text-xs rounded-lg px-3 py-2 ${
                msg.role === 'user'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-800 text-gray-200'
              }`}
            >
              <div className="whitespace-pre-wrap leading-relaxed">
                {msg.role === 'assistant' ? formatContent(msg.content) : msg.content}
              </div>
              {msg.role === 'assistant' && msg.query_type && (
                <div className="flex items-center gap-1 mt-1 flex-wrap">
                  <span className="inline-block text-[10px] bg-gray-700 text-gray-400 px-1.5 py-0.5 rounded">
                    {msg.query_type}
                  </span>
                  {msg.hasMapData && (
                    <span className="inline-block text-[10px] bg-emerald-900/60 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-700/50">
                      📍 en mapa
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-800 text-gray-400 text-xs rounded-lg px-3 py-2 animate-pulse">
              Consultando...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div className="px-3 py-2 border-t border-gray-800">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Haz una pregunta..."
            disabled={loading}
            className="flex-1 bg-gray-800 text-gray-200 text-xs rounded px-3 py-1.5 border border-gray-700 focus:outline-none focus:border-emerald-500 placeholder-gray-600 disabled:opacity-50"
          />
          <button
            onClick={() => void handleSend()}
            disabled={loading || !input.trim()}
            className="p-1.5 rounded bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <PaperAirplaneIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
