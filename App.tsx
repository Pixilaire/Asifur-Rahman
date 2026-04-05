
import React, { useContext } from 'react';
import { AppContext } from './contexts/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import FileUploadArea from './components/FileUploadArea';
import ImageGrid from './components/ImageGrid';
import StatsDisplay from './components/StatsDisplay';

const App: React.FC = () => {
  const context = useContext(AppContext);

  if (!context) {
    return <div>Loading context...</div>; // Or some error state
  }
  const { darkMode } = context;

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <HeroSection />
        <FileUploadArea />
        <StatsDisplay />
        <ImageGrid />
      </main>
      <Footer />
    </div>
  );
};

export default App;
