import React from 'react';
import { Assembly } from '../types';
import { TrashIcon, ExportIcon } from './icons';

interface AssemblyListProps {
  assemblies: Assembly[];
  onRemove: (id: string) => void;
  onReview: () => void;
}

const AssemblyList: React.FC<AssemblyListProps> = ({ assemblies, onRemove, onReview }) => {
  const totalListedWeight = assemblies.reduce((sum, item) => sum + item.totalWeight, 0);

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border border-border-color">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-text-primary">Build List</h3>
        <button
          onClick={onReview}
          disabled={assemblies.length === 0}
          className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-brand-primary text-white rounded-lg shadow-sm hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-light transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          <ExportIcon className="h-4 w-4" />
          <span>Review & Export</span>
        </button>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
        {assemblies.length > 0 ? (
          assemblies.map((assembly, index) => (
            <div key={assembly.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex-grow">
                <p className="font-semibold text-text-primary">
                  <span className="text-brand-secondary">{`#${index + 1}`}</span> {assembly.steelRef}
                </p>
                <p className="text-sm text-text-secondary">{assembly.steelSection.name}</p>
              </div>
              <div className="flex items-center space-x-4">
                <p className="font-mono text-md font-medium text-text-primary">{assembly.totalWeight.toFixed(2)} kg</p>
                <button
                  onClick={() => onRemove(assembly.id)}
                  className="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full transition-colors"
                  aria-label={`Remove assembly ${assembly.steelRef}`}
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-text-secondary bg-gray-50 rounded-lg">
            <p>Your build list is empty.</p>
            <p className="text-sm">Use the "Add to Build List" button to save an assembly.</p>
          </div>
        )}
      </div>

      {assemblies.length > 0 && (
        <div className="mt-4 pt-4 border-t-2">
          <div className="flex justify-between items-center">
            <h4 className="text-lg font-bold text-text-primary">List Total Weight</h4>
            <p className="font-mono text-xl font-extrabold text-brand-primary">{totalListedWeight.toFixed(2)} kg</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssemblyList;
