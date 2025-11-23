import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ApiKeyModal from './components/ApiKeyModal';
import LandingPage from './components/LandingPage';
import ChatInterface from './components/ChatInterface';
import PersonaSummary from './components/PersonaSummary';
import VideoList from './components/VideoList';

function App() {
  const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
  const [step, setStep] = useState('landing'); // landing, chat, summary, results
  const [userData, setUserData] = useState({
    image: null,
    initialBlurb: '',
    chatHistory: [],
    personaSummary: '',
    recommendations: []
  });

  useEffect(() => {
    if (apiKey) {
      localStorage.setItem('gemini_api_key', apiKey);
    }
  }, [apiKey]);

  const handleApiKeySubmit = (key) => {
    setApiKey(key);
  };

  const handleStart = (image, blurb) => {
    setUserData(prev => ({ ...prev, image, initialBlurb: blurb }));
    setStep('chat');
  };

  const handleChatComplete = (summary, history) => {
      setUserData(prev => ({ ...prev, personaSummary: summary, chatHistory: history }));
      setStep('summary');
  }

  const handleSummaryApproved = (recommendations) => {
      setUserData(prev => ({ ...prev, recommendations }));
      setStep('results');
  }

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {!apiKey && (
          <ApiKeyModal key="modal" onSubmit={handleApiKeySubmit} />
        )}
        
        {apiKey && step === 'landing' && (
          <LandingPage key="landing" onStart={handleStart} />
        )}

        {apiKey && step === 'chat' && (
            <ChatInterface 
                key="chat" 
                apiKey={apiKey}
                initialData={userData}
                onComplete={handleChatComplete}
            />
        )}

        {apiKey && step === 'summary' && (
            <PersonaSummary 
                key="summary"
                apiKey={apiKey}
                summary={userData.personaSummary}
                onApprove={handleSummaryApproved}
                onRefine={() => setStep('chat')}
            />
        )}

        {apiKey && step === 'results' && (
            <VideoList 
                key="results"
                recommendations={userData.recommendations}
            />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
