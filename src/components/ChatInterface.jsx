import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { startChat, sendMessage, generatePersonaSummary } from '../services/ai';

const ChatInterface = ({ apiKey, initialData, onComplete }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [chatSession, setChatSession] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        const initChat = async () => {
            try {
                const { chat, response } = await startChat(apiKey, initialData.image, initialData.initialBlurb);
                setChatSession(chat);
                setMessages([
                    { role: 'model', text: response }
                ]);
            } catch (error) {
                console.error("Failed to start chat:", error);
                setMessages([{ role: 'model', text: `Sorry, I encountered an error analyzing your feed: ${error.message || error.toString()}. Please check your API key and try again.` }]);
            } finally {
                setIsLoading(false);
            }
        };

        initChat();
    }, []);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || !chatSession) return;

        const userMessage = input;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
        setIsLoading(true);

        try {
            // Check if we have enough context (e.g. 5-10 messages) to summarize
            // For now, let's just keep chatting until the user or bot decides to stop?
            // The requirement says "asks 5-10 questions".
            // We can add a "Done" button or heuristic.
            // Let's add a "Generate Persona" button that appears after 5 messages.

            const response = await sendMessage(chatSession, userMessage);
            setMessages(prev => [...prev, { role: 'model', text: response }]);
        } catch (error) {
            console.error("Failed to send message:", error);
            setMessages(prev => [...prev, { role: 'model', text: "Sorry, something went wrong. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFinish = async () => {
        setIsLoading(true);
        try {
            // We ask the bot to summarize based on the conversation
            const summaryPrompt = "Based on our conversation, please summarize the persona I want to become in a concise paragraph. Focus on the key traits, goals, and content preferences.";
            const summary = await sendMessage(chatSession, summaryPrompt);
            onComplete(summary, messages);
        } catch (error) {
            console.error("Failed to summarize:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container max-w-4xl h-screen py-8 flex flex-col">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-between items-center mb-6"
            >
                <h2 className="text-2xl font-bold">Persona Discovery</h2>
                {messages.length >= 6 && (
                    <button onClick={handleFinish} className="btn-primary text-sm">
                        I'm ready to see my Persona
                    </button>
                )}
            </motion.div>

            <div className="flex-1 overflow-y-auto mb-6 space-y-4 pr-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                {messages.map((msg, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`flex items-start gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`p-2 rounded-full ${msg.role === 'user' ? 'bg-primary' : 'bg-gray-700'}`}>
                                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                            </div>
                            <div className={`p-4 rounded-2xl ${msg.role === 'user'
                                ? 'bg-primary/20 border border-primary/30 rounded-tr-none'
                                : 'glass-panel rounded-tl-none'
                                }`}>
                                <p className="whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {isLoading && (
                    <div className="flex justify-start">
                        <div className="flex items-start gap-3">
                            <div className="p-2 rounded-full bg-gray-700">
                                <Bot size={20} />
                            </div>
                            <div className="glass-panel p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                                <Loader2 size={16} className="animate-spin" />
                                <span className="text-sm text-gray-400">Thinking...</span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="relative">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your answer..."
                    className="input-field pr-12 py-4"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-primary disabled:opacity-50 transition-colors"
                >
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
};

export default ChatInterface;
