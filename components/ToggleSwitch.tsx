
import React, { memo } from 'react';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  ariaLabel?: string;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = memo(({ checked, onChange, label, ariaLabel }) => {
  const handleToggle = () => {
    onChange(!checked);
  };

  return (
    <label htmlFor={label ? `toggle-${label.replace(/\s+/g, '-').toLowerCase()}`: undefined} className="flex items-center cursor-pointer select-none">
      {label && <span className="mr-2 text-sm text-neutral-700 dark:text-neutral-300">{label}</span>}
      <div className="relative">
        <input
          id={label ? `toggle-${label.replace(/\s+/g, '-').toLowerCase()}`: undefined}
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={handleToggle}
          aria-label={ariaLabel || label}
        />
        <div className={`block w-10 h-6 rounded-full transition-colors duration-200 ease-in-out ${checked ? 'bg-primary-DEFAULT' : 'bg-neutral-300 dark:bg-neutral-600'}`}></div>
        <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 ease-in-out ${checked ? 'transform translate-x-4' : ''}`}></div>
      </div>
    </label>
  );
});

export default ToggleSwitch;