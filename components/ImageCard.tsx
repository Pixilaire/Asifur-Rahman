
import React, { useContext, useEffect, useCallback, memo } from 'react';
import { AppContext } from '../contexts/AppContext';
import { UploadedFile, OutputFormat } from '../types';
import ProgressBar from './ProgressBar';
import ToggleSwitch from './ToggleSwitch';
import Dropdown from './Dropdown';
import DownloadIcon from './icons/DownloadIcon';
import TrashIcon from './icons/TrashIcon';
import CheckCircleIcon from './icons/CheckCircleIcon';

interface ImageCardProps {
  fileData: UploadedFile;
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const ImageCard: React.FC<ImageCardProps> = memo(({ fileData }) => {
  const context = useContext(AppContext);

  if (!context) return null;
  const { updateFileOptions, updateFileStatusProgress, removeFile, incrementDownloads, translations } = context;

  useEffect(() => {
    if (fileData.status === 'queued') {
      updateFileStatusProgress(fileData.id, 'processing', 0);
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 15) + 10; // Simulate variable progress (faster)
        if (currentProgress >= 100) {
          clearInterval(interval);
          updateFileStatusProgress(fileData.id, 'completed', 100);
        } else {
          updateFileStatusProgress(fileData.id, 'processing', currentProgress);
        }
      }, 100 + Math.random() * 150); // Reduced interval for faster simulation
      return () => clearInterval(interval);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fileData.status, fileData.id]);

  const handleSmoothingChange = useCallback((value: boolean) => {
    updateFileOptions(fileData.id, { smoothing: value });
  }, [fileData.id, updateFileOptions]);

  const handleColorReductionChange = useCallback((value: boolean) => {
    updateFileOptions(fileData.id, { colorReduction: value });
  }, [fileData.id, updateFileOptions]);

  const handleOutputFormatChange = useCallback((value: OutputFormat) => {
    updateFileOptions(fileData.id, { outputFormat: value });
  }, [fileData.id, updateFileOptions]);
  
  const handleDownload = () => {
    if (fileData.status !== 'completed') return;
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
  };

  const outputFormatOptions = Object.values(OutputFormat).map(format => ({
    value: format,
    label: format,
  }));

  const getStatusChipColor = () => {
    switch(fileData.status) {
      case 'completed': return 'bg-green-100 text-green-700 dark:bg-green-700 dark:text-green-100';
      case 'processing': return 'bg-blue-100 text-blue-700 dark:bg-blue-700 dark:text-blue-100 animate-pulseCustom';
      case 'queued': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-700 dark:text-yellow-100';
      case 'error': return 'bg-red-100 text-red-700 dark:bg-red-700 dark:text-red-100';
      default: return 'bg-neutral-100 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-100';
    }
  };
  
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
      <div className="p-4 md:p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-3">
          <h3 className="text-lg font-semibold text-neutral-800 dark:text-neutral-100 truncate w-full md:w-auto" title={fileData.name}>
            {fileData.name}
          </h3>
          <button 
            onClick={() => removeFile(fileData.id)}
            className="text-neutral-500 hover:text-red-500 dark:text-neutral-400 dark:hover:text-red-400 transition-colors p-1 -m-1 ml-auto md:ml-2"
            title={translations.remove || "Remove"}
          >
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-3">{formatFileSize(fileData.size)}</p>

        <div className="mb-4">
           <div className="flex justify-between items-center mb-1">
             <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${getStatusChipColor()}`}>
                {translations[fileData.status] || fileData.status}
             </span>
            {fileData.status === 'processing' && <span className="text-xs text-primary-DEFAULT dark:text-primary-light">{fileData.progress}%</span>}
            {fileData.status === 'completed' && <CheckCircleIcon className="w-5 h-5 text-green-500" />}
           </div>
          {(fileData.status === 'processing' || fileData.status === 'queued') && (
            <ProgressBar progress={fileData.progress} />
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">{translations.original || "Original"}</h4>
            <img src={fileData.previewUrl} alt={fileData.name} className="w-full h-32 object-contain rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-700/50" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">{translations.vectorPreview || "Vector Preview"}</h4>
            {fileData.status === 'completed' ? (
              <div
                className="w-full h-32 rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-700/50 p-2 flex items-center justify-center"
                dangerouslySetInnerHTML={{ __html: fileData.vectorPreviewContent }}
              />
            ) : (
              <div className="w-full h-32 rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-700/50 flex items-center justify-center text-neutral-400 dark:text-neutral-500 text-xs">
                {fileData.status === 'processing' ? (translations.processing || 'Processing...') : (translations.queued || 'Queued...')}
              </div>
            )}
          </div>
        </div>

        {fileData.status === 'completed' && (
          <div className="mb-4 p-3 bg-neutral-50 dark:bg-neutral-700/30 rounded-md">
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">{translations.options || "Options"}</h4>
            <div className="space-y-3">
              <ToggleSwitch
                label={translations.smoothing || "Smoothing"}
                checked={fileData.options.smoothing}
                onChange={handleSmoothingChange}
              />
              <ToggleSwitch
                label={translations.colorReduction || "Color Reduction"}
                checked={fileData.options.colorReduction}
                onChange={handleColorReductionChange}
              />
              <Dropdown
                label={translations.outputFormat || "Output Format"}
                options={outputFormatOptions}
                selectedValue={fileData.options.outputFormat}
                onChange={handleOutputFormatChange}
              />
            </div>
          </div>
        )}
        
        <button
          onClick={handleDownload}
          disabled={fileData.status !== 'completed'}
          className="w-full flex items-center justify-center bg-secondary-DEFAULT hover:bg-secondary-dark text-white font-semibold py-2 px-4 rounded-md shadow-sm transition-colors duration-200 disabled:bg-neutral-300 dark:disabled:bg-neutral-600 disabled:cursor-not-allowed disabled:text-neutral-500"
        >
          <DownloadIcon className="w-5 h-5 mr-2" />
          {translations.download || "Download"} {fileData.options.outputFormat}
        </button>
      </div>
    </div>
  );
});

export default ImageCard;