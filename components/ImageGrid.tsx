
import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import ImageCard from './ImageCard';
import DownloadIcon from './icons/DownloadIcon';

const ImageGrid: React.FC = () => {
  const context = useContext(AppContext);

  if (!context) return null;
  const { uploadedFiles, translations, incrementDownloads } = context;

  const handleDownloadAll = () => {
    uploadedFiles.forEach(fileData => {
      if (fileData.status === 'completed') {
        const svgData = fileData.vectorPreviewContent;
        const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        const extension = fileData.options.outputFormat.toLowerCase();
        link.download = `${fileData.name.substring(0, fileData.name.lastIndexOf('.')) || fileData.name}_vector.${extension}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        incrementDownloads(fileData.name, fileData.options.outputFormat);
      }
    });
  };
  
  const completedFilesCount = uploadedFiles.filter(f => f.status === 'completed').length;

  if (uploadedFiles.length === 0) {
    return (
      <div className="text-center py-10 text-neutral-500 dark:text-neutral-400">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mx-auto mb-4 opacity-50">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
        {translations.noFilesUploaded || "No files uploaded yet. Start by uploading some images!"}
      </div>
    );
  }

  return (
    <section className="mt-8">
      {completedFilesCount > 0 && (
         <div className="mb-6 flex justify-end">
            <button
                onClick={handleDownloadAll}
                disabled={completedFilesCount === 0}
                className="bg-primary-DEFAULT hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-md shadow-sm transition-colors duration-200 disabled:bg-neutral-300 dark:disabled:bg-neutral-600 flex items-center"
            >
                <DownloadIcon className="w-5 h-5 mr-2" />
                {translations.downloadAll || "Download All Completed"} ({completedFilesCount})
            </button>
         </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {uploadedFiles.map(fileData => (
          <ImageCard key={fileData.id} fileData={fileData} />
        ))}
      </div>
    </section>
  );
};

export default ImageGrid;
