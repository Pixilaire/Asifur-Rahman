
import React, { memo } from 'react';

interface ProgressBarProps {
  progress: number; // 0-100
  label?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = memo(({ progress, label }) => {
  const cappedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full">
      {label && <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-1 block">{label}</span>}
      <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2.5">
        <div
          className="bg-primary-DEFAULT h-2.5 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${cappedProgress}%` }}
        ></div>
      </div>
    </div>
  );
});

export default ProgressBar;