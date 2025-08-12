import React from 'react';
import { SteelSection } from '../types';
import { RulerIcon, TagIcon } from './icons/index';

interface SteelSelectorProps {
  steelSections: SteelSection[];
  selectedSteelId: string | null;
  steelLength: number;
  steelRef: string;
  onSteelIdChange: (id: string) => void;
  onSteelLengthChange: (length: number) => void;
  onSteelRefChange: (ref: string) => void;
}

const SteelSelector: React.FC<SteelSelectorProps> = ({
  steelSections,
  selectedSteelId,
  steelLength,
  steelRef,
  onSteelIdChange,
  onSteelLengthChange,
  onSteelRefChange
}) => {
  const steelTypes = ['UB', 'UC', 'PFC', 'SHS', 'RHS'];

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border border-border-color">
      <h3 className="text-xl font-semibold text-text-primary mb-4">Steel Beam</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label htmlFor="steel-ref" className="block text-sm font-medium text-text-secondary mb-1">
            Steel Ref
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <TagIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="steel-ref"
              value={steelRef}
              onChange={(e) => onSteelRefChange(e.target.value)}
              className="w-full p-3 pl-10 bg-surface border border-border-color rounded-lg shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-brand-light transition-all duration-200 ease-in-out"
              placeholder="e.g., Beam B-01, Lintel 1"
            />
          </div>
        </div>
        <div>
          <label htmlFor="steel-type" className="block text-sm font-medium text-text-secondary mb-1">
            Section Type
          </label>
          <select
            id="steel-type"
            value={selectedSteelId || ''}
            onChange={(e) => onSteelIdChange(e.target.value)}
            className="w-full p-3 bg-surface border border-border-color rounded-lg shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-brand-light transition-all duration-200 ease-in-out"
          >
            <option value="" disabled>Select a steel section...</option>
            {steelTypes.map(type => (
              <optgroup label={type} key={type}>
                {steelSections
                  .filter(s => s.type === type)
                  .map(section => (
                    <option key={section.id} value={section.id}>
                      {section.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="steel-length" className="block text-sm font-medium text-text-secondary mb-1">
            Length (mm)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <RulerIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="number"
              id="steel-length"
              value={steelLength}
              onChange={(e) => onSteelLengthChange(parseFloat(e.target.value) || 0)}
              min="0"
              step="10"
              className="w-full p-3 pl-10 bg-surface border border-border-color rounded-lg shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-brand-light transition-all duration-200 ease-in-out"
              placeholder="e.g., 6000"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SteelSelector;