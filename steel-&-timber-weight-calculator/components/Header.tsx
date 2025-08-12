
import React from 'react';
import { WeightIcon } from './icons/index';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <WeightIcon className="h-8 w-8 text-brand-primary" />
            <h1 className="text-2xl font-bold text-text-primary tracking-tight">
              Steel & Timber Weight Calculator
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
