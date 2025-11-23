import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, ArrowRight, Image as ImageIcon } from 'lucide-react';

const LandingPage = ({ onStart }) => {
    const [image, setImage] = useState(null);
    const [blurb, setBlurb] = useState('');
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = () => {
        if (image && blurb) {
            onStart(image, blurb);
        }
    };

    return (
        <div className="container min-h-screen flex flex-col items-center justify-center py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                    Your'eFeed
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Transform your digital diet. Upload your current YouTube feed, tell us who you want to become, and let AI curate your path.
                </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl">
                {/* Upload Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-panel p-8 flex flex-col items-center justify-center min-h-[400px] border-2 border-dashed border-gray-700 hover:border-primary/50 transition-colors cursor-pointer relative overflow-hidden group"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current.click()}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileChange}
                    />

                    {image ? (
                        <div className="relative w-full h-full flex items-center justify-center">
                            <img src={image} alt="Feed Preview" className="max-h-[350px] rounded-lg shadow-2xl object-contain" />
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <p className="text-white font-medium">Click to change</p>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center p-6">
                            <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <Upload size={32} className="text-gray-400 group-hover:text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Upload Feed Screenshot</h3>
                            <p className="text-gray-500">Drag & drop or click to browse</p>
                        </div>
                    )}
                </motion.div>

                {/* Input Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col justify-center space-y-6"
                >
                    <div className="glass-panel p-8">
                        <label className="block text-lg font-medium mb-4 text-gray-300">
                            Who do you want to be?
                        </label>
                        <textarea
                            value={blurb}
                            onChange={(e) => setBlurb(e.target.value)}
                            placeholder="e.g., I want to be a productive software engineer who understands finance and cooks healthy meals..."
                            className="input-field h-40 resize-none mb-6 bg-black/20"
                        />

                        <button
                            onClick={handleSubmit}
                            disabled={!image || !blurb}
                            className={`btn-primary w-full flex items-center justify-center gap-2 ${(!image || !blurb) ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Start Transformation <ArrowRight size={20} />
                        </button>
                    </div>

                    <div className="glass-panel p-6 bg-primary/5 border-primary/10">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-primary/20 rounded-lg">
                                <ImageIcon size={24} className="text-primary" />
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1">How it works</h4>
                                <p className="text-sm text-gray-400">
                                    Our AI analyzes your current content consumption patterns and creates a personalized bridge to your desired identity.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LandingPage;
