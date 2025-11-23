import { useState } from 'react';
import { motion } from 'framer-motion';
import { Key } from 'lucide-react';

const ApiKeyModal = ({ onSubmit }) => {
    const [inputKey, setInputKey] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputKey.trim().length > 0) {
            onSubmit(inputKey);
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-8 max-w-md w-full text-center"
            >
                <div className="flex justify-center mb-6">
                    <div className="p-4 rounded-full bg-primary/20 text-primary">
                        <Key size={32} color="var(--primary-color)" />
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-2 text-white">Enter your API Key</h2>
                <p className="text-gray-400 mb-6">
                    To keep this tool free, please provide your own Google Gemini API key.
                    It is stored locally in your browser and never sent to our servers.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="password"
                        value={inputKey}
                        onChange={(e) => setInputKey(e.target.value)}
                        placeholder="Paste your Gemini API Key here"
                        className="input-field"
                        autoFocus
                    />
                    <button type="submit" className="btn-primary w-full">
                        Get Started
                    </button>
                </form>

                <div className="mt-4 text-sm text-gray-500">
                    <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        Don't have a key? Get one here →
                    </a>
                </div>
            </motion.div>
        </div>
    );
};

export default ApiKeyModal;
