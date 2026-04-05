
import React, { useState, useRef, useEffect, memo } from 'react';

interface DropdownOption<T> {
  value: T;
  label: string;
}

interface DropdownProps<T> {
  options: DropdownOption<T>[];
  selectedValue: T;
  onChange: (value: T) => void;
  label?: string;
  ariaLabel?: string;
  className?: string;
  buttonClassName?: string;
  menuClassName?: string;
}

const DropdownInner = <T extends string | number,>(
  { options, selectedValue, onChange, label, ariaLabel, className, buttonClassName, menuClassName }: DropdownProps<T>
) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selectedOption = options.find(opt => opt.value === selectedValue);

  const handleToggle = () => setIsOpen(!isOpen);
  const handleSelect = (value: T) => {
    onChange(value);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative inline-block text-left ${className || ''}`} ref={dropdownRef}>
      {label && <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">{label}</label>}
      <div>
        <button
          type="button"
          className={`inline-flex justify-between w-full rounded-md border border-neutral-300 dark:border-neutral-600 shadow-sm px-4 py-2 bg-white dark:bg-neutral-700 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-100 dark:focus:ring-offset-neutral-800 focus:ring-primary-DEFAULT ${buttonClassName || ''}`}
          onClick={handleToggle}
          aria-haspopup="true"
          aria-expanded={isOpen}
          aria-label={ariaLabel || label}
        >
          {selectedOption?.label || 'Select...'}
          <svg className="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className={`origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white dark:bg-neutral-700 ring-1 ring-black ring-opacity-5 focus:outline-none z-10 ${menuClassName || ''}`} role="menu" aria-orientation="vertical">
          <div className="py-1 max-h-60 overflow-y-auto" role="none">
            {options.map(option => (
              <button
                key={option.value.toString()}
                onClick={() => handleSelect(option.value)}
                className={`${
                  option.value === selectedValue ? 'bg-neutral-100 dark:bg-neutral-600 text-neutral-900 dark:text-white' : 'text-neutral-700 dark:text-neutral-200'
                } block w-full text-left px-4 py-2 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-600 hover:text-neutral-900 dark:hover:text-white`}
                role="menuitem"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Use a generic type constraint that satisfies the usage
const Dropdown = memo(DropdownInner) as typeof DropdownInner;


export default Dropdown;