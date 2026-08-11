import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { Bot, Send, Sparkles, User, RefreshCw, Zap } from 'lucide-react';

interface CareerAssistantChatProps {
  profile: StudentProfile;
}

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  time: string;
}

export const CareerAssistantChat: React.FC<CareerAssistantChatProps> = ({ profile }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: `Hello ${profile.name}! I am your CareerPilot AI Advisor. I've analyzed your B.Tech Computer Science profile (CGPA: ${profile.cgpa}) and current readiness score of ${profile.readinessScore || 94}%. How can I help you prepare for your upcoming campus placement drives?`,
      time: 'Just now'
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const samplePrompts = [
    'What should I learn next to crack product-based companies?',
    'Am I ready for a Java / Backend Developer role?',
    'Give me 5 top React interview questions with answers.',
    'Create a 30-day placement preparation plan for me.'
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: Message = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query })
      });

      const data = await res.json();
      const botReply = data.reply || "I'm analyzing your placement query. Based on your profile, focus on mastering System Design and solving Medium level LeetCode tree problems.";

      setMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          text: botReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto animate-fade-in flex flex-col h-[calc(100vh-140px)]">
      {/* Header */}
      <div className="bg-[#1d2022] rounded-2xl p-4 border border-[#45464d]/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#44e2cd] to-[#9162fc] flex items-center justify-center p-0.5">
            <div className="w-full h-full bg-[#101415] rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-[#44e2cd]" />
            </div>
          </div>
          <div>
            <h2 className="text-base font-bold text-white">CareerPilot AI Advisor</h2>
            <p className="text-[11px] font-mono text-[#44e2cd]">Gemini 3.6 Placement Assistant</p>
          </div>
        </div>

        <span className="text-xs font-mono text-[#909097] hidden sm:inline-block">
          Personalized for {profile.preferredRole}
        </span>
      </div>

      {/* Suggested Prompt Chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {samplePrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="bg-[#1d2022] hover:bg-[#323537] text-[#c6c6cd] hover:text-white border border-[#45464d]/30 px-3 py-1.5 rounded-full text-xs font-mono shrink-0 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-[#44e2cd]" />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="bg-[#101415] rounded-2xl border border-[#45464d]/30 p-4 flex-1 overflow-y-auto space-y-4 scrollbar-thin">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 max-w-[85%] ${
              msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-[#44e2cd] text-[#003731]'
                  : 'bg-[#1d2022] text-[#d0bcff] border border-[#45464d]/40'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-1 ${
                msg.sender === 'user'
                  ? 'bg-[#44e2cd] text-[#003731] font-medium'
                  : 'bg-[#1d2022] text-[#e0e3e5] border border-[#45464d]/30'
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.text}</div>
              <div
                className={`text-[10px] font-mono text-right ${
                  msg.sender === 'user' ? 'text-[#003731]/70' : 'text-[#909097]'
                }`}
              >
                {msg.time}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-[#1d2022] text-[#d0bcff] border border-[#45464d]/40 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-[#1d2022] border border-[#45464d]/30 rounded-2xl p-4 text-xs text-[#c6c6cd] flex items-center gap-2">
              <RefreshCw className="w-4 h-4 animate-spin text-[#44e2cd]" />
              <span>CareerPilot AI is drafting guidance...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="bg-[#1d2022] rounded-2xl border border-[#45464d]/30 p-2 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about interviews, resumes, DSA, or placement strategy..."
          className="flex-1 bg-transparent border-none outline-none px-3 text-xs sm:text-sm text-white"
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-[#44e2cd] text-[#003731] p-2.5 rounded-xl hover:shadow-[0_0_15px_rgba(68,226,205,0.4)] transition-all disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
