import React from 'react';
import { TimberPiece } from '../types';
import { RulerIcon, TrashIcon, PlusIcon } from './icons/index';

interface TimberInputGroupProps {
  timberPieces: TimberPiece[];
  setTimberPieces: React.Dispatch<React.SetStateAction<TimberPiece[]>>;
}

const TimberInputRow: React.FC<{
  piece: TimberPiece;
  updatePiece: (id: string, newValues: Partial<TimberPiece>) => void;
  removePiece: (id:string) => void;
  index: number;
}> = ({ piece, updatePiece, removePiece, index }) => {

  const handleInputChange = (field: keyof TimberPiece, value: string) => {
    updatePiece(piece.id, { [field]: parseFloat(value) || 0 });
  };
  
  return (
    <div className="grid grid-cols-12 gap-2 items-center p-2 rounded-lg hover:bg-gray-50">
       <div className="col-span-12 sm:col-span-1">
        <span className="font-semibold text-text-secondary">#{index + 1}</span>
      </div>
      <div className="col-span-12 sm:col-span-3">
        <label className="text-sm font-medium text-text-secondary sr-only" htmlFor={`width-${piece.id}`}>Width (mm)</label>
        <DimensionInput
            id={`width-${piece.id}`}
            value={piece.width}
            onChange={(e) => handleInputChange('width', e.target.value)}
            placeholder="Width"
        />
      </div>
       <div className="col-span-12 sm:col-span-3">
        <label className="text-sm font-medium text-text-secondary sr-only" htmlFor={`depth-${piece.id}`}>Depth (mm)</label>
        <DimensionInput
            id={`depth-${piece.id}`}
            value={piece.depth}
            onChange={(e) => handleInputChange('depth', e.target.value)}
            placeholder="Depth"
        />
      </div>
       <div className="col-span-12 sm:col-span-4">
        <label className="text-sm font-medium text-text-secondary sr-only" htmlFor={`length-${piece.id}`}>Length (mm)</label>
        <DimensionInput
            id={`length-${piece.id}`}
            value={piece.length}
            onChange={(e) => handleInputChange('length', e.target.value)}
            placeholder="Length"
        />
      </div>
      <div className="col-span-12 sm:col-span-1 flex justify-end">
        <button
          onClick={() => removePiece(piece.id)}
          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full transition-colors"
          aria-label="Remove timber piece"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

const DimensionInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <RulerIcon className="h-4 w-4 text-gray-400" />
        </div>
        <input
            type="number"
            {...props}
            min="0"
            className="w-full p-2.5 pl-9 bg-surface border border-border-color rounded-lg shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-brand-light transition-all duration-200 ease-in-out"
        />
    </div>
);


const TimberInputGroup: React.FC<TimberInputGroupProps> = ({ timberPieces, setTimberPieces }) => {

  const addPiece = () => {
    const newPiece: TimberPiece = {
      id: `timber_${Date.now()}`,
      width: 0,
      depth: 0,
      length: 0,
    };
    setTimberPieces(prev => [...prev, newPiece]);
  };

  const removePiece = (id: string) => {
    setTimberPieces(prev => prev.filter(p => p.id !== id));
  };
  
  const updatePiece = (id: string, newValues: Partial<TimberPiece>) => {
    setTimberPieces(prev => prev.map(p => p.id === id ? { ...p, ...newValues } : p));
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border border-border-color">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-text-primary">Timber Pieces</h3>
        <button
          onClick={addPiece}
          className="flex items-center space-x-2 px-4 py-2 bg-brand-primary text-white rounded-lg shadow-sm hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-light transition-colors"
        >
          <PlusIcon className="h-5 w-5"/>
          <span>Add Piece</span>
        </button>
      </div>
       <div className="hidden sm:grid grid-cols-12 gap-2 px-2 pb-2 border-b border-border-color">
         <div className="col-span-1 font-semibold text-xs text-text-secondary uppercase tracking-wider">#</div>
         <div className="col-span-3 font-semibold text-xs text-text-secondary uppercase tracking-wider">Width (mm)</div>
         <div className="col-span-3 font-semibold text-xs text-text-secondary uppercase tracking-wider">Depth (mm)</div>
         <div className="col-span-4 font-semibold text-xs text-text-secondary uppercase tracking-wider">Length (mm)</div>
       </div>
      <div className="space-y-2 mt-2">
        {timberPieces.length > 0 ? (
          timberPieces.map((piece, index) => (
            <TimberInputRow key={piece.id} piece={piece} updatePiece={updatePiece} removePiece={removePiece} index={index}/>
          ))
        ) : (
          <div className="text-center py-6 text-text-secondary bg-gray-50 rounded-lg">
            <p>No timber pieces added.</p>
            <p className="text-sm">Click "Add Piece" to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimberInputGroup;
