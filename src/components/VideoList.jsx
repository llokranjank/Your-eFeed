import { motion } from 'framer-motion';
import { Youtube, ExternalLink, Search } from 'lucide-react';

const VideoList = ({ recommendations }) => {
    return (
        <div className="container min-h-screen py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h2 className="text-4xl font-bold mb-4">Your Curated Feed</h2>
                <p className="text-gray-400">Watch these to start your transformation</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((video, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass-panel p-6 hover:border-primary/50 transition-colors group"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-red-500/10 rounded-full text-red-500">
                                <Youtube size={24} />
                            </div>
                            <a
                                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(video.query)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-500 hover:text-white transition-colors"
                            >
                                <ExternalLink size={20} />
                            </a>
                        </div>

                        <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                            {video.title}
                        </h3>

                        <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                            {video.reason}
                        </p>

                        <a
                            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(video.query)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-glow transition-colors"
                        >
                            <Search size={16} />
                            Search on YouTube
                        </a>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-center mt-12 text-gray-500 text-sm"
            >
                <p>Start watching these videos to influence your algorithm.</p>
            </motion.div>
        </div>
    );
};

export default VideoList;
