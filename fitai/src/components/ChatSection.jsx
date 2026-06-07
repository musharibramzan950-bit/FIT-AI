import React, { useRef, useEffect, useState } from 'react';
import { useChat } from '../hooks/useChat';

const QUICK_QUESTIONS = [
  'What should I eat today?',
  'Why am I not losing weight?',
  'Best exercises for abs?',
  'How to build muscle fast?',
  'How much protein do I need?',
  'Is my sleep affecting gains?',
];

export default function ChatSection({ userData }) {
  const { messages, loading, sendMessage } = useChat(userData);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input.trim());
    setInput('');
  };

  return (
    <div>
      {/* Quick questions */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: '1.25rem' }}>
        {QUICK_QUESTIONS.map(q => (
          <button
            key={q}
            onClick={() => { setInput(q); }}
            style={{
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
              color: '#64748b', fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.78rem', padding: '0.35rem 0.8rem', borderRadius: 8,
              cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.target.style.borderColor = 'rgba(0,245,200,0.3)'; e.target.style.color = '#94a3b8'; }}
            onMouseLeave={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.color = '#64748b'; }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div style={{ height: 420, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', paddingRight: 4, marginBottom: '1rem' }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            maxWidth: '78%',
            alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
          }}>
            {m.role === 'ai' && (
              <div style={{ fontSize: '0.68rem', color: '#00f5c8', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>⚡ FitAI Trainer</div>
            )}
            <div style={{
              padding: '0.9rem 1.1rem', borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
              background: m.role === 'user' ? 'rgba(0,245,200,0.1)' : '#1e293b',
              border: `1px solid ${m.role === 'user' ? 'rgba(0,245,200,0.2)' : 'rgba(255,255,255,0.06)'}`,
              fontSize: '0.88rem', lineHeight: 1.65, color: '#e2e8f0',
            }}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf: 'flex-start', maxWidth: '78%' }}>
            <div style={{ fontSize: '0.68rem', color: '#00f5c8', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>⚡ FitAI Trainer</div>
            <div style={{ padding: '0.9rem 1.1rem', borderRadius: '16px 16px 16px 4px', background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 6, alignItems: 'center' }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  width: 7, height: 7, borderRadius: '50%', background: '#00f5c8',
                  animation: `bounce 1.1s ${i * 0.2}s ease-in-out infinite`,
                }} />
              ))}
              <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }`}</style>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
          placeholder="Ask your AI trainer anything…"
          style={{
            flex: 1, background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12,
            padding: '0.8rem 1rem', color: '#f1f5f9', fontSize: '0.9rem',
            fontFamily: "'Space Grotesk', sans-serif", outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={e => e.target.style.borderColor = 'rgba(0,245,200,0.4)'}
          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          style={{
            background: 'linear-gradient(135deg, #00f5c8, #00c4a0)', color: '#000',
            border: 'none', borderRadius: 12, padding: '0.8rem 1.4rem',
            fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
            fontSize: '0.88rem', cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
            opacity: loading || !input.trim() ? 0.5 : 1, transition: 'all 0.2s',
          }}
        >
          Send →
        </button>
      </div>
    </div>
  );
}
