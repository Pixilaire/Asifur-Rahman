
import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { UploadedFile, Language, OutputFormat, Translations, LanguagePack } from '../types';
import { TRANSLATIONS, MOCK_SVG_CONTENT, AVAILABLE_LANGUAGES } from '../constants';

interface AppContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  translations: Translations;
  uploadedFiles: UploadedFile[];
  addFiles: (files: File[]) => void;
  updateFileOptions: (fileId: string, newOptions: Partial<UploadedFile['options']>) => void;
  updateFileStatusProgress: (fileId: string, status: UploadedFile['status'], progress?: number) => void;
  removeFile: (fileId: string) => void;
  totalDownloads: number;
  incrementDownloads: (fileName: string, format: OutputFormat) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [language, setLanguage] = useState<Language>(() => {
     const savedLang = localStorage.getItem('language') as Language;
     return AVAILABLE_LANGUAGES.some(lang => lang.code === savedLang) ? savedLang : Language.EN;
  });
  
  const [translations, setTranslations] = useState<Translations>(TRANSLATIONS[language]);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [totalDownloads, setTotalDownloads] = useState<number>(() => {
    const savedDownloads = localStorage.getItem('totalDownloads');
    return savedDownloads ? parseInt(savedDownloads, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('language', language);
    setTranslations(TRANSLATIONS[language]);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('totalDownloads', totalDownloads.toString());
  }, [totalDownloads]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prevMode => !prevMode);
  }, []);

  const addFiles = useCallback((files: File[]) => {
    const newUploadedFiles: UploadedFile[] = files.map(file => ({
      id: crypto.randomUUID(),
      file,
      name: file.name,
      size: file.size,
      previewUrl: URL.createObjectURL(file),
      status: 'queued',
      progress: 0,
      vectorPreviewContent: '', // Will be set on completion
      options: {
        smoothing: true,
        colorReduction: false,
        outputFormat: OutputFormat.SVG,
      },
    }));
    setUploadedFiles(prevFiles => [...prevFiles, ...newUploadedFiles]);
  }, []);

  const updateFileOptions = useCallback((fileId: string, newOptions: Partial<UploadedFile['options']>) => {
    setUploadedFiles(prevFiles =>
      prevFiles.map(f =>
        f.id === fileId ? { ...f, options: { ...f.options, ...newOptions } } : f
      )
    );
  }, []);

  const updateFileStatusProgress = useCallback((fileId: string, status: UploadedFile['status'], progress?: number) => {
    setUploadedFiles(prevFiles =>
      prevFiles.map(f => {
        if (f.id === fileId) {
          const updatedFile = { ...f, status };
          if (progress !== undefined) {
            updatedFile.progress = progress;
          }
          if (status === 'completed') {
            updatedFile.vectorPreviewContent = MOCK_SVG_CONTENT; // Set mock SVG on completion
          }
          return updatedFile;
        }
        return f;
      })
    );
  }, []);
  
  const removeFile = useCallback((fileId: string) => {
    setUploadedFiles(prevFiles => {
      const fileToRemove = prevFiles.find(f => f.id === fileId);
      if (fileToRemove && fileToRemove.previewUrl) {
        URL.revokeObjectURL(fileToRemove.previewUrl);
      }
      return prevFiles.filter(f => f.id !== fileId);
    });
  }, []);

  const incrementDownloads = useCallback((fileName: string, format: OutputFormat) => {
    setTotalDownloads(prevCount => prevCount + 1);
    console.log(`Download logged: ${fileName}, Format: ${format}, Timestamp: ${new Date().toISOString()}`);
  }, []);

  return (
    <AppContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        language,
        setLanguage,
        translations,
        uploadedFiles,
        addFiles,
        updateFileOptions,
        updateFileStatusProgress,
        removeFile,
        totalDownloads,
        incrementDownloads,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
