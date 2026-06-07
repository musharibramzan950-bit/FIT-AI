import { useState, useCallback } from 'react';

export function useChat(userData) {
  const systemPrompt = userData
    ? `You are an elite AI personal fitness trainer called FitAI. Be concise, direct, and motivating. 
       User profile: Name=${userData.name}, Goal=${userData.goal}, BMI=${userData.bmi}, 
       TDEE=${userData.tdee} kcal, Experience=${userData.experience}, Split=${userData.split}, 
       Body Fat=${userData.bf}%, Sleep=${userData.sleep}h/night, Gym days/week=${userData.gymDays}.
       Give specific, actionable advice tailored to this user. Keep responses under 150 words.`
    : `You are an elite AI personal fitness trainer called FitAI. Give concise, practical, motivating fitness advice. Keep responses under 150 words.`;

  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: `Hey ${userData?.name || 'Athlete'}! 💪 I'm your AI fitness trainer. Ask me anything — nutrition, workouts, recovery, supplements, or how to reach your goals faster.`,
    },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || loading) return;

    const userMsg = { role: 'user', text: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    const apiMessages = [...messages.filter(m => m.role === 'user'), userMsg]
      .map(m => ({ role: 'user', content: m.text }));

    // Build proper conversation history
    const conversation = [];
    messages.forEach(m => {
      if (m.role === 'user')       conversation.push({ role: 'user',      content: m.text });
      else if (m.role === 'ai' && conversation.length > 0) conversation.push({ role: 'assistant', content: m.text });
    });
    conversation.push({ role: 'user', content: text.trim() });

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 300,
          system: systemPrompt,
          messages: conversation,
        }),
      });

      const data = await res.json();
      const reply = data.content?.[0]?.text || 'Sorry, I had trouble connecting. Please try again.';
      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Connection error. Check your network and try again.' }]);
    } finally {
      setLoading(false);
    }
  }, [messages, loading, systemPrompt]);

  return { messages, loading, sendMessage };
}
