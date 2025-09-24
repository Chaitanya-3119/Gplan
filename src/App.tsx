import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ChatHistory, { HistoryItem } from './components/ChatHistory';
import Footer from './components/Footer';
import AboutSection from './components/AboutSection';
import FeaturesGrid from './components/FeaturesGrid';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import BackToTop from './components/BackToTop';

function App() {
  const navigate = useNavigate();
  const [floorPlanImage, setFloorPlanImage] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  // Home page is marketing-only. We still load history for the History sidebar.

  // Load persisted state on mount
  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('afpg_history');
      if (storedHistory) {
        const parsed: HistoryItem[] = JSON.parse(storedHistory);
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {}

    try {
      const lastImage = localStorage.getItem('afpg_last_image');
      if (lastImage) setFloorPlanImage(lastImage);
    } catch {}
  }, []);

  // Persist history when it changes
  useEffect(() => {
    try {
      localStorage.setItem('afpg_history', JSON.stringify(history));
    } catch {}
  }, [history]);

  // Persist last selected/generated image (for DesignPage to pick up)
  useEffect(() => {
    try {
      if (floorPlanImage) {
        localStorage.setItem('afpg_last_image', floorPlanImage);
      }
    } catch {}
  }, [floorPlanImage]);

  const handleStartDesigning = () => {
    navigate('/design');
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    try { localStorage.setItem('afpg_last_image', item.thumbnail); } catch {}
    setFloorPlanImage(item.thumbnail);
    setIsHistoryOpen(false);
    navigate('/design');
  };

  return (
    <div id="top" className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <Header 
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        onToggleHistory={() => setIsHistoryOpen(!isHistoryOpen)}
        onGoToDesign={handleStartDesigning}
      />
      <HeroSection onStartDesigning={handleStartDesigning} />

      {/* Marketing / Info Sections */}
      <FeaturesGrid />
      <AboutSection />
      <FAQSection />
      <ContactSection />
      <BackToTop />
      {/* Chat History Sidebar */}
      <ChatHistory
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectItem={handleSelectHistoryItem}
      />
      
      <Footer />
    </div>
  );
}

export default App;