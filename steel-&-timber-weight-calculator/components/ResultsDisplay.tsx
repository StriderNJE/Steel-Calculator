import React from 'react';
import { DocumentAddIcon } from './icons';

interface Part {
  name: string;
  description: string;
  weight: number;
}

interface ResultsDisplayProps {
  parts: Part[];
  totalWeight: number;
  onAddToList: () => void;
  canAddToList: boolean;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ parts, totalWeight, onAddToList, canAddToList }) => {
  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border border-border-color flex flex-col h-full">
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <h3 className="text-xl font-semibold text-text-primary">Current Calculation</h3>
      </div>
      
      <div className="mb-6 flex-grow">
        <h4 className="text-lg font-medium text-text-primary mb-3">Part List</h4>
        <div className="space-y-3">
          {parts.length > 0 ? (
            parts.map((part, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-brand-primary">{part.name}</p>
                  <p className="text-sm text-text-secondary">{part.description}</p>
                </div>
                <p className="font-mono text-lg font-medium text-text-primary">{part.weight.toFixed(2)} kg</p>
              </div>
            ))
          ) : (
             <div className="text-center py-6 text-text-secondary bg-gray-50 rounded-lg">
                <p>Calculations will appear here.</p>
                <p className="text-sm">Please select a steel beam to start.</p>
             </div>
          )}
        </div>
      </div>
      
      <div className="mt-auto space-y-4">
        <div className="pt-4 border-t-2 border-dashed">
           <div className="flex justify-between items-center p-4 bg-brand-primary text-white rounded-lg">
              <h4 className="text-2xl font-bold">Total Weight</h4>
              <p className="font-mono text-3xl font-extrabold">{totalWeight.toFixed(2)} kg</p>
           </div>
        </div>
        <button
          onClick={onAddToList}
          disabled={!canAddToList}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white font-bold rounded-lg shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
          aria-label="Add current assembly to build list"
        >
          <DocumentAddIcon className="h-6 w-6" />
          <span>Add to Build List</span>
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;
