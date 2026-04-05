
import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Language } from '../types';
import { AVAILABLE_LANGUAGES } from '../constants';
import ToggleSwitch from './ToggleSwitch';
import Dropdown from './Dropdown';
import SunIcon from './icons/SunIcon';
import MoonIcon from './icons/MoonIcon';
import LanguageIcon from './icons/LanguageIcon';

const Header: React.FC = () => {
  const context = useContext(AppContext);

  if (!context) return null;
  const { darkMode, toggleDarkMode, language, setLanguage, translations } = context;

  const languageOptions = AVAILABLE_LANGUAGES.map(lang => ({
    value: lang.code,
    label: lang.name,
  }));

  return (
    <header className="bg-white dark:bg-neutral-800 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-primary-DEFAULT dark:text-primary-light">
          Vectorizer<span className="text-secondary-DEFAULT dark:text-secondary-light">AI</span> Pro
        </h1>
        <div className="flex items-center space-x-3 md:space-x-4">
          <div className="flex items-center space-x-1">
            {darkMode ? <MoonIcon className="w-5 h-5 text-yellow-400" /> : <SunIcon className="w-5 h-5 text-yellow-500" />}
            <ToggleSwitch
              checked={darkMode}
              onChange={toggleDarkMode}
              ariaLabel={translations.darkMode || "Toggle dark mode"}
            />
          </div>
          <div className="flex items-center">
            <LanguageIcon className="w-5 h-5 mr-1 text-neutral-600 dark:text-neutral-300"/>
            <Dropdown
              options={languageOptions}
              selectedValue={language}
              onChange={(val) => setLanguage(val as Language)}
              ariaLabel={translations.language || "Select language"}
              buttonClassName="py-1 px-2 text-xs md:text-sm"
              menuClassName="w-40"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
