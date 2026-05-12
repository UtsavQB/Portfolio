import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { chatWithGemini } from "../lib/ai";
import { useResumeStore } from "../lib/store";

export function AIChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string; isSuggestion?: boolean }[]>([
        { role: 'assistant', text: "Hi, I'm Utsav's AI assistant! 🚀 I can help you explore his work, optimize your own resume, or answer any questions about his projects. How can I help you today?" }
    ]);
    const [showSuggestions, setShowSuggestions] = useState(true);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { personalInfo, experience, education, skills, apiKey } = useResumeStore();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (textOverride?: string) => {
        const messageText = textOverride || input;
        if (!messageText.trim() || isLoading) return;

        const userMessage = { role: 'user' as const, text: messageText };
        setMessages(prev => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);
        setShowSuggestions(false);

        try {
            const activeKey = (apiKey?.trim() || import.meta.env.VITE_GEMINI_API_KEY)?.trim();

            if (!activeKey) {
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    text: "I can't find an API Key. Please ensure VITE_GEMINI_API_KEY is set in your .env file."
                }]);
                return;
            }

            const resumeContext = { personalInfo, experience, education, skills };
            const response = await chatWithGemini([...messages, userMessage], resumeContext, activeKey);

            // Clear error on success if we were using a custom key
            if (apiKey) useResumeStore.getState().setApiKeyError(null);

            setMessages(prev => [...prev, { role: 'assistant', text: response }]);
        } catch (error: any) {
            let errorMessage = `API Error: ${error.message}`;

            if (error.message.includes('API_KEY_INVALID') || error.message.includes('400')) {
                errorMessage = "The API Key provided is invalid. Please check your .env file or the AI Settings in the Resume Builder.";
                useResumeStore.getState().setApiKeyError(errorMessage);
            }

            setMessages(prev => [...prev, {
                role: 'assistant',
                text: errorMessage
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const suggestions = [
        "How can I improve my resume?",
        "Review my work experience",
        "Give me career advice",
        "What is AntiGravity?"
    ];

    return (
        <div className="fixed bottom-6 right-6 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] bg-white/90 dark:bg-zinc-950/90 backdrop-blur-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-primary-500/5">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white">
                                    <Sparkles className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-zinc-900 dark:text-zinc-50">AntiGravity AI</h3>
                                    <p className="text-[10px] text-primary-500 font-bold uppercase tracking-widest">Always Active</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors"
                            >
                                <X className="w-5 h-5 text-zinc-500" />
                            </button>
                        </div>
                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar bg-gradient-to-b from-transparent to-primary-500/5">
                            {messages.map((msg, idx) => {
                                const actionMatch = msg.text.match(/\[ACTION\]([\s\S]*?)\[\/ACTION\]/);
                                const cleanText = msg.text.replace(/\[ACTION\][\s\S]*?\[\/ACTION\]/, '').trim();
                                let actionData: any = null;
                                
                                if (actionMatch) {
                                    try {
                                        actionData = JSON.parse(actionMatch[1]);
                                    } catch (e) {
                                        console.error("Failed to parse action JSON", e);
                                    }
                                }

                                return (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        key={idx} 
                                        className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                                    >
                                        <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${msg.role === 'user'
                                            ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-tr-none'
                                            : 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-tl-none border border-zinc-200/50 dark:border-zinc-800/50'
                                            }`}>
                                            <p className="text-sm leading-relaxed whitespace-pre-wrap break-words font-medium">{cleanText}</p>
                                        </div>

                                        {actionData && (
                                            <motion.div 
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="mt-3 w-[90%] bg-primary-500/5 dark:bg-primary-500/10 border border-primary-500/20 rounded-2xl p-4"
                                            >
                                                <div className="flex items-center gap-2 mb-2 text-primary-600 dark:text-primary-400">
                                                    <Sparkles className="w-4 h-4" />
                                                    <span className="text-[10px] font-bold uppercase tracking-wider">Proposed Improvement</span>
                                                </div>
                                                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mb-3 font-medium">
                                                    The AI suggested an update to your {actionData.type.replace(/_/g, ' ').toLowerCase()}.
                                                </p>
                                                <button
                                                    onClick={() => {
                                                        const store = useResumeStore.getState();
                                                        switch (actionData.type) {
                                                            case 'UPDATE_PERSONAL_INFO':
                                                            case 'UPDATE_SUMMARY':
                                                                store.updatePersonalInfo(actionData.data);
                                                                break;
                                                            case 'ADD_SKILL':
                                                                store.updateSkills([...store.skills, actionData.data.skill]);
                                                                break;
                                                            case 'ADD_EXPERIENCE':
                                                                store.addExperience({ id: crypto.randomUUID(), ...actionData.data });
                                                                break;
                                                        }
                                                        // Remove action from UI by updating message
                                                        setMessages(prev => prev.map((m, i) => i === idx ? { ...m, text: cleanText + "\n\n✅ Applied successfully!" } : m));
                                                    }}
                                                    className="w-full py-2 bg-primary-500 text-white rounded-xl text-xs font-bold hover:bg-primary-600 transition-all shadow-md shadow-primary-500/20"
                                                >
                                                    Apply Change
                                                </button>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                );
                            })}

                            {showSuggestions && !isLoading && (
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {suggestions.map((suggestion, i) => (
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            key={i}
                                            onClick={() => handleSend(suggestion)}
                                            className="text-[11px] font-bold uppercase tracking-wider px-4 py-2 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 rounded-full transition-all shadow-sm"
                                        >
                                            {suggestion}
                                        </motion.button>
                                    ))}
                                </div>
                            )}

                            {isLoading && (
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex justify-start"
                                >
                                    <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl rounded-tl-none border border-zinc-200/50 dark:border-zinc-800/50 shadow-sm">
                                        <div className="flex gap-1.5">
                                            <motion.span animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                                            <motion.span animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                                            <motion.span animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>


                        {/* Input */}
                        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type your message..."
                                    className="w-full pl-4 pr-12 py-3 bg-zinc-100 dark:bg-zinc-900 border-none rounded-2xl focus:ring-2 focus:ring-primary-500 text-sm text-zinc-900 dark:text-zinc-100"
                                />
                                <button
                                    onClick={() => handleSend()}
                                    disabled={!input.trim() || isLoading}
                                    className="absolute right-2 p-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 rounded-full bg-primary-500 text-white shadow-2xl shadow-primary-500/40 flex items-center justify-center hover:bg-primary-600 transition-colors relative group"
            >
                {!isOpen && (
                    <span className="absolute inset-0 rounded-full bg-primary-500 animate-ping opacity-20" />
                )}
                {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}

                {!isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        whileHover={{ opacity: 1, x: 0 }}
                        className="absolute right-full mr-4 px-3 py-1.5 bg-zinc-900 text-white text-xs rounded-lg whitespace-nowrap pointer-events-none hidden md:block"
                    >
                        Chat with AI Assistant
                    </motion.div>
                )}
            </motion.button>
        </div>
    );
}
