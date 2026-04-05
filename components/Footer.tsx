
import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

const Footer: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) return null;
  const { translations } = context;

  const footerLinks = [
    { label: translations.about || "About", href: "#" },
    { label: translations.faq || "FAQ", href: "#" },
    { label: translations.contact || "Contact", href: "#" },
  ];

  return (
    <footer className="bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 py-8 text-center">
      <div className="container mx-auto px-4">
        <div className="flex justify-center space-x-6 mb-4">
          {footerLinks.map(link => (
            <a key={link.label} href={link.href} className="hover:text-primary-DEFAULT dark:hover:text-primary-light transition-colors">
              {link.label}
            </a>
          ))}
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} VectorizerAI Pro. All rights reserved. (Simulation)
        </p>
         <p className="text-xs mt-2 text-neutral-500 dark:text-neutral-400">
          This is a UI/UX demonstration. No real vectorization occurs.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
