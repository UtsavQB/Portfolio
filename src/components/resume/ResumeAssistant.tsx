import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Loader2, Sparkles } from 'lucide-react';
import { useResumeStore } from '../../lib/store';
import { chatWithGemini } from '../../lib/ai';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    text: string;
}

export function ResumeAssistant() {
    const store = useResumeStore();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', role: 'assistant', text: 'Hi! I am your AI Resume Assistant. Ask me for tips, formatting advice, or to review your current resume!' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isTyping) return;

        if (!store.apiKey) {
            alert('Please set your Gemini API Key in the AI Assistant Settings within the form first.');
            return;
        }

        const userMessage: Message = { id: Date.now().toString(), role: 'user', text: input.trim() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        try {
            // Prepare history for API
            const historyForApi = messages.map(m => ({ role: m.role, text: m.text }));
            historyForApi.push({ role: 'user', text: userMessage.text });

            // Prepare resume context (excluding non-relevant data like ID or templates)
            const resumeContext = {
                personalInfo: store.personalInfo,
                experience: store.experience,
                education: store.education,
                skills: store.skills
            };

            const response = await chatWithGemini(historyForApi, resumeContext, store.apiKey);

            const assistantMessage: Message = { id: (Date.now() + 1).toString(), role: 'assistant', text: response };
            setMessages(prev => [...prev, assistantMessage]);
        } catch (error: any) {
            let errorMessage = `Sorry, I encountered an error: ${error.message}`;
            
            if (error.message.includes('API_KEY_INVALID') || error.message.includes('400')) {
                errorMessage = "The API Key provided is invalid. Please check the AI Assistant Settings within the form above.";
            }

            setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', text: errorMessage }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <>
            {/* Floating Action Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-primary-600 to-indigo-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform z-50 print:hidden ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
                title="AI Resume Assistant"
            >
                <Sparkles className="w-6 h-6" />
            </button>

            {/* Chat Window */}
            <div className={`fixed bottom-6 right-6 w-[380px] h-[550px] max-h-[80vh] max-w-[calc(100vw-3rem)] glass rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right z-50 print:hidden ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>

                {/* Header */}
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary-600 to-indigo-600 text-white">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        <h3 className="font-semibold">AI Resume Coach</h3>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50 dark:bg-zinc-950 custom-scrollbar">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${msg.role === 'user' ? 'bg-primary-600 text-white rounded-tr-sm' : 'bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-tl-sm'}`}>
                                <p className="whitespace-pre-wrap break-words leading-relaxed">{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                                <span className="w-2 h-2 bg-primary-500 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                <span className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSend} className="p-3 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask for advice..."
                        className="flex-1 bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl px-4 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isTyping}
                        className="w-10 h-10 bg-primary-600 text-white rounded-xl flex items-center justify-center hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                    >
                        {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 ml-0.5" />}
                    </button>
                </form>
            </div>
        </>
    );
}
