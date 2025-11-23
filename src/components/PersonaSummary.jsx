import { motion } from 'framer-motion';
import { Check, RefreshCw } from 'lucide-react';
import { getRecommendations } from '../services/ai';
import { useState } from 'react';

const PersonaSummary = ({ apiKey, summary, onApprove, onRefine }) => {
    const [isGenerating, setIsGenerating] = useState(false);

    const handleApprove = async () => {
        setIsGenerating(true);
        try {
            const recommendations = await getRecommendations(apiKey, summary);
            onApprove(recommendations);
        } catch (error) {
            console.error("Failed to get recommendations:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="container min-h-screen flex items-center justify-center py-12">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-8 max-w-2xl w-full"
            >
                <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                    Your New Persona
                </h2>

                <div className="bg-black/30 p-6 rounded-xl border border-white/5 mb-8">
                    <p className="text-lg leading-relaxed text-gray-200">
                        {summary}
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={onRefine}
                        className="px-6 py-3 rounded-lg border border-gray-600 hover:border-gray-400 hover:bg-white/5 transition-all flex items-center justify-center gap-2"
                        disabled={isGenerating}
                    >
                        <RefreshCw size={20} />
                        Refine Further
                    </button>

                    <button
                        onClick={handleApprove}
                        disabled={isGenerating}
                        className="btn-primary flex items-center justify-center gap-2 min-w-[200px]"
                    >
                        {isGenerating ? (
                            <>Generating Feed...</>
                        ) : (
                            <>
                                <Check size={20} />
                                This is Me
                            </>
                        )}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default PersonaSummary;
