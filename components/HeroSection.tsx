
import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

const HeroSection: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) return null;
  const { translations } = context;

  const handleUploadClick = () => {
    // Attempt to trigger the file input in FileUploadArea
    const fileInput = document.getElementById('file-upload-input') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  };

  return (
    <section className="py-12 md:py-20 text-center">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 text-neutral-900 dark:text-neutral-100">
        {translations.heroTitle || "Convert Images to Vector Instantly"}
      </h2>
      <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto mb-8">
        {translations.heroSubtitle || "Upload one or many images to get crisp, scalable vector results."}
      </p>
      <button
        onClick={handleUploadClick}
        className="bg-primary-DEFAULT hover:bg-primary-dark dark:bg-primary-light dark:hover:bg-primary-DEFAULT text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-lg"
      >
        {translations.uploadButton || "Upload Image(s)"}
      </button>
    </section>
  );
};

export default HeroSection;
