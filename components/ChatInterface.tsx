import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, Code2, ShieldCheck, ArrowRight } from 'lucide-react';
import { Message, Role, ApigeeTopic } from '../types';
import { sendMessageStream } from '../services/gemini';
import { MarkdownRenderer } from './MarkdownRenderer';

const SUGGESTED_TOPICS: ApigeeTopic[] = [
  {
    id: '1',
    title: 'OAuth 2.0 Security',
    description: 'Implement secure token validation policies',
    prompt: 'How do I implement OAuth 2.0 Client Credentials flow in Apigee X using XML policies? Please provide code snippets.',
    icon: 'shield'
  },
  {
    id: '2',
    title: 'Spike Arrest vs Quota',
    description: 'Understanding traffic management',
    prompt: 'Explain the technical difference between Spike Arrest and Quota policies in Apigee. When should I use which?',
    icon: 'code'
  },
  {
    id: '3',
    title: 'Custom Java Callouts',
    description: 'Extending proxy functionality',
    prompt: 'Guide me through creating a Java Callout in Apigee to transform a complex JSON payload.',
    icon: 'sparkles'
  }
];

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await sendMessageStream(text);
      
      const aiMessageId = (Date.now() + 1).toString();
      const initialAiMessage: Message = {
        id: aiMessageId,
        role: Role.MODEL,
        content: '',
        timestamp: new Date(),
        isStreaming: true,
      };

      setMessages((prev) => [...prev, initialAiMessage]);

      let fullContent = '';

      for await (const chunk of stream) {
        fullContent += chunk;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMessageId
              ? { ...msg, content: fullContent }
              : msg
          )
        );
      }

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === aiMessageId
            ? { ...msg, isStreaming: false }
            : msg
        )
      );

    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: Role.MODEL,
        content: "I encountered an error processing your request. Please check your API key or network connection.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px-76px)] max-w-5xl mx-auto w-full">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-8 scroll-smooth">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-10 animate-in fade-in duration-700">
            <div className="space-y-6 max-w-2xl px-4">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 rounded-full"></div>
                <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl mb-4">
                  <Bot className="w-12 h-12 text-blue-400" />
                </div>
              </div>
              
              <div className="space-y-3">
                <h2 className="text-4xl font-bold text-white tracking-tight">
                  Apigee Professional Consultant
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed max-w-lg mx-auto">
                  Expert guidance on API Architecture, Security Policies, and Hybrid Implementations. 
                  <span className="block mt-2 text-sm font-medium text-slate-500">Powered by Everything In AI</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl px-4">
              {SUGGESTED_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => handleSend(topic.prompt)}
                  className="group flex flex-col items-start p-5 bg-slate-900/50 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/30 rounded-2xl transition-all duration-300 text-left hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1"
                >
                  <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-blue-500/10 group-hover:text-blue-400 text-slate-400 transition-colors mb-4">
                    {topic.icon === 'shield' && <ShieldCheck className="w-6 h-6" />}
                    {topic.icon === 'code' && <Code2 className="w-6 h-6" />}
                    {topic.icon === 'sparkles' && <Sparkles className="w-6 h-6" />}
                  </div>
                  <h3 className="font-semibold text-slate-200 mb-2 group-hover:text-blue-300">{topic.title}</h3>
                  <p className="text-sm text-slate-500 leading-snug">{topic.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-5 ${msg.role === Role.USER ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${
              msg.role === Role.USER 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-800 border border-slate-700 text-blue-400'
            }`}>
              {msg.role === Role.USER ? <User size={20} /> : <Bot size={20} />}
            </div>

            {/* Content */}
            <div className={`flex flex-col max-w-[90%] ${msg.role === Role.USER ? 'items-end' : 'items-start w-full'}`}>
              <div className={`px-6 py-5 shadow-sm ${
                msg.role === Role.USER
                  ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm'
                  : 'bg-slate-900/80 border border-slate-800 text-slate-300 w-full rounded-2xl rounded-tl-sm ring-1 ring-white/5'
              }`}>
                {msg.role === Role.USER ? (
                  <p className="whitespace-pre-wrap leading-relaxed text-[15px]">{msg.content}</p>
                ) : (
                  <div className="markdown-body">
                     <MarkdownRenderer content={msg.content} />
                  </div>
                )}
              </div>
              
              {/* Timestamp / Status */}
              <div className="mt-2 flex items-center gap-2 px-2">
                {msg.isStreaming && msg.role === Role.MODEL && (
                   <span className="flex items-center gap-2 text-xs text-blue-400 animate-pulse font-medium">
                     <Sparkles size={12} />
                     Generating Professional Response...
                   </span>
                )}
                {!msg.isStreaming && (
                  <span className="text-[11px] text-slate-600 font-medium tracking-wide">
                    {msg.role === Role.USER ? 'YOU' : 'APIGEE EXPERT'} • {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-800 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl opacity-10 group-hover:opacity-20 transition duration-500 blur"></div>
          <div className="relative flex items-end gap-3 bg-slate-900 rounded-xl p-2 border border-slate-800 shadow-xl">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask detailed questions about Apigee configuration..."
              className="w-full bg-transparent text-slate-200 placeholder-slate-500 text-[15px] p-3 focus:outline-none resize-none min-h-[52px] max-h-[200px]"
              style={{ height: '52px' }}
            />
            <button
              onClick={() => handleSend(input)}
              disabled={isLoading || !input.trim()}
              className={`p-3.5 rounded-xl flex items-center justify-center transition-all duration-200 mb-[1px] ${
                isLoading || !input.trim()
                  ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20 active:scale-95'
              }`}
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};