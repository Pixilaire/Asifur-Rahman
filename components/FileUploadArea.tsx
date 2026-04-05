
import React, { useCallback, useContext, useState } from 'react';
import { AppContext } from '../contexts/AppContext';
import { ACCEPTED_FILE_TYPES } from '../constants';
import UploadIcon from './icons/UploadIcon';

const FileUploadArea: React.FC = () => {
  const context = useContext(AppContext);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!context) return null;
  const { addFiles, translations } = context;

  const handleFiles = useCallback((files: FileList | null) => {
    setError(null);
    if (!files) return;

    const validFiles: File[] = [];
    const invalidFiles: string[] = [];

    Array.from(files).forEach(file => {
      if (ACCEPTED_FILE_TYPES.includes(file.type)) {
        validFiles.push(file);
      } else {
        invalidFiles.push(file.name);
      }
    });

    if (validFiles.length > 0) {
      addFiles(validFiles);
    }
    if (invalidFiles.length > 0) {
      setError(`${translations.fileTypeError} (${invalidFiles.join(', ')})`);
    }
  }, [addFiles, translations]);

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
  }, [handleFiles]);

  const onFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(event.target.files);
     // Reset file input to allow uploading the same file again
    if (event.target) {
        event.target.value = '';
    }
  }, [handleFiles]);

  return (
    <section className="mb-8">
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`border-2 border-dashed rounded-lg p-8 md:p-12 text-center cursor-pointer transition-colors duration-200
                    ${isDragging ? 'border-primary-DEFAULT bg-primary-light/10 dark:bg-primary-dark/20' : 'border-neutral-300 dark:border-neutral-600 hover:border-primary-light dark:hover:border-primary-dark hover:bg-neutral-50 dark:hover:bg-neutral-800'}`}
        onClick={() => document.getElementById('file-upload-input')?.click()}
      >
        <input
          type="file"
          id="file-upload-input"
          multiple
          accept={ACCEPTED_FILE_TYPES.join(',')}
          onChange={onFileChange}
          className="hidden"
        />
        <div className="flex flex-col items-center justify-center">
          <UploadIcon className="w-12 h-12 text-neutral-400 dark:text-neutral-500 mb-4" />
          <p className="text-neutral-600 dark:text-neutral-300 font-medium">
            {translations.dropFilesHere || "Drop files here or click to select"}
          </p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            JPG, PNG, BMP supported
          </p>
        </div>
      </div>
      {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
    </section>
  );
};

export default FileUploadArea;
