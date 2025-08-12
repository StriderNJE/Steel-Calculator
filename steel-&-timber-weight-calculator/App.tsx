import React, { useState, useMemo } from 'react';
import { SteelSection, TimberPiece, Assembly } from './types';
import { STEEL_SECTIONS, PINE_DENSITY_KG_M3 } from './constants';
import Header from './components/Header';
import SteelSelector from './components/SteelSelector';
import TimberInputGroup from './components/TimberInputGroup';
import ResultsDisplay from './components/ResultsDisplay';
import AssemblyList from './components/AssemblyList';
import PreviewPage from './components/PreviewPage';

const App: React.FC = () => {
  const [view, setView] = useState<'input' | 'preview'>('input');
  
  // State for the current item being edited
  const [selectedSteelId, setSelectedSteelId] = useState<string | null>(STEEL_SECTIONS[4].id);
  const [steelLength, setSteelLength] = useState<number>(6000);
  const [steelRef, setSteelRef] = useState<string>('');
  const [timberPieces, setTimberPieces] = useState<TimberPiece[]>([]);

  // State for the stored list of assemblies
  const [assemblyList, setAssemblyList] = useState<Assembly[]>([]);

  const selectedSteel = useMemo(() => {
    return STEEL_SECTIONS.find(s => s.id === selectedSteelId) || null;
  }, [selectedSteelId]);

  // Calculations for the *current* item
  const steelWeight = useMemo(() => {
    if (!selectedSteel || !steelLength) return 0;
    return selectedSteel.weightKgPerM * (steelLength / 1000);
  }, [selectedSteel, steelLength]);

  const timberWeights = useMemo(() => {
    return timberPieces.map(piece => {
      if (piece.width <= 0 || piece.depth <= 0 || piece.length <= 0) {
        return { ...piece, weight: 0 };
      }
      const volumeM3 = (piece.width / 1000) * (piece.depth / 1000) * (piece.length / 1000);
      return { ...piece, weight: volumeM3 * PINE_DENSITY_KG_M3 };
    });
  }, [timberPieces]);

  const totalCurrentWeight = useMemo(() => {
    const totalTimberWeight = timberWeights.reduce((sum, piece) => sum + piece.weight, 0);
    return steelWeight + totalTimberWeight;
  }, [steelWeight, timberWeights]);

  const currentPartsList = useMemo(() => {
    const parts = [];
    if (selectedSteel && steelWeight > 0) {
      const steelName = `Steel: ${steelRef ? `${steelRef} (${selectedSteel.name})` : selectedSteel.name}`;
      parts.push({
        name: steelName,
        description: `1 x ${steelLength}mm`,
        weight: steelWeight,
      });
    }
    timberWeights.forEach((piece, index) => {
      if (piece.weight > 0) {
        parts.push({
          name: `Timber #${index + 1}`,
          description: `1 x ${piece.width}mm x ${piece.depth}mm x ${piece.length}mm`,
          weight: piece.weight,
        });
      }
    });
    return parts;
  }, [selectedSteel, steelWeight, steelLength, timberWeights, steelRef]);
  
  const handleAddAssembly = () => {
    if (!selectedSteel || steelLength <= 0) return;

    const newAssembly: Assembly = {
      id: `assembly_${Date.now()}`,
      steelRef: steelRef || 'N/A',
      steelSection: selectedSteel,
      steelLength: steelLength,
      timberPieces: timberPieces,
      totalWeight: totalCurrentWeight,
    };

    setAssemblyList(prev => [...prev, newAssembly]);

    // Reset inputs for next entry
    setSteelRef('');
    setSteelLength(6000);
    setTimberPieces([]);
    // Keep steel type selected for convenience
  };

  const handleRemoveAssembly = (id: string) => {
    setAssemblyList(prev => prev.filter(a => a.id !== id));
  };

  const handleExportToCsv = () => {
    if (assemblyList.length === 0) return;

    const escapeField = (field: string | number) => `"${String(field).replace(/"/g, '""')}"`;

    const headers = ['Steel Reference', 'Section Size', 'Length (mm)', 'Approx Weight (Kg)'];
    const rows = assemblyList.map(assembly => 
      [
        escapeField(assembly.steelRef), 
        escapeField(assembly.steelSection.name), 
        assembly.steelLength,
        assembly.totalWeight.toFixed(2)
      ].join(',')
    );

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'weight_calculation_summary.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (view === 'preview') {
    return (
      <PreviewPage 
        assemblies={assemblyList}
        onExport={handleExportToCsv}
        onBack={() => setView('input')}
      />
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-8">
            <SteelSelector
              steelSections={STEEL_SECTIONS}
              selectedSteelId={selectedSteelId}
              steelLength={steelLength}
              steelRef={steelRef}
              onSteelIdChange={setSelectedSteelId}
              onSteelLengthChange={setSteelLength}
              onSteelRefChange={setSteelRef}
            />
            <TimberInputGroup
              timberPieces={timberPieces}
              setTimberPieces={setTimberPieces}
            />
          </div>
          <div className="space-y-8">
            <ResultsDisplay 
              parts={currentPartsList} 
              totalWeight={totalCurrentWeight} 
              onAddToList={handleAddAssembly}
              canAddToList={!!selectedSteel && steelLength > 0}
            />
            <AssemblyList 
              assemblies={assemblyList}
              onRemove={handleRemoveAssembly}
              onReview={() => setView('preview')}
            />
          </div>
        </div>
      </main>
      <footer className="text-center text-sm text-gray-500 mt-12 pb-4">
          <p>Calculations are for estimation purposes only. Steel weights based on standard data. Timber density assumed to be {PINE_DENSITY_KG_M3} kg/m³ (Pine).</p>
          <p>&copy; {new Date().getFullYear()} Weight Calculator App. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
