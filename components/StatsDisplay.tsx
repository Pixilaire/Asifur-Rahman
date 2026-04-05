
import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import DownloadIcon from './icons/DownloadIcon';

const StatsDisplay: React.FC = () => {
  const context = useContext(AppContext);

  if (!context) return null;
  const { totalDownloads, translations, uploadedFiles } = context;
  
  if (uploadedFiles.length === 0 && totalDownloads === 0) {
      return null; // Don't show if no activity yet
  }

  return (
    <div className="my-8 p-4 bg-white dark:bg-neutral-800 rounded-lg shadow">
      <div className="flex flex-col sm:flex-row justify-around items-center space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="flex items-center text-neutral-700 dark:text-neutral-200">
          <DownloadIcon className="w-8 h-8 mr-3 text-secondary-DEFAULT" />
          <div>
            <div className="text-2xl font-bold">{totalDownloads}</div>
            <div className="text-sm text-neutral-500 dark:text-neutral-400">{translations.totalDownloads || "Total Downloads"}</div>
          </div>
        </div>
        {/* You can add more stats here if needed */}
         <div className="flex items-center text-neutral-700 dark:text-neutral-200">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 mr-3 text-primary-DEFAULT">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
             </svg>
           <div>
            <div className="text-2xl font-bold">{uploadedFiles.length}</div>
            <div className="text-sm text-neutral-500 dark:text-neutral-400">{translations.uploading || "Files in Session"}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsDisplay;
