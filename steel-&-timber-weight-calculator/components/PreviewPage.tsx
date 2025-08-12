import React from 'react';
import { Assembly } from '../types';
import Header from './Header';
import { ExportIcon, ArrowLeftIcon } from './icons';

interface PreviewPageProps {
  assemblies: Assembly[];
  onExport: () => void;
  onBack: () => void;
}

const PreviewPage: React.FC<PreviewPageProps> = ({ assemblies, onExport, onBack }) => {
  const totalWeight = assemblies.reduce((sum, item) => sum + item.totalWeight, 0);
  
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-border-color">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 pb-4 border-b">
            <div>
              <h2 className="text-2xl font-bold text-text-primary">Preview & Export</h2>
              <p className="text-text-secondary mt-1">Review your build list before exporting to CSV.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition-colors"
                >
                <ArrowLeftIcon className="h-5 w-5" />
                <span>Back to Calculator</span>
              </button>
              <button
                onClick={onExport}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
                >
                <ExportIcon className="h-5 w-5" />
                <span>Export to CSV</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Steel Reference</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Section Size</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Length (mm)</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">Approx Weight (Kg)</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {assemblies.map(assembly => (
                  <tr key={assembly.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-primary">{assembly.steelRef}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{assembly.steelSection.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{assembly.steelLength}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-mono text-text-primary">{assembly.totalWeight.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-100">
                <tr>
                  <td colSpan={3} className="px-6 py-3 text-right text-sm font-bold text-text-primary">Total Combined Weight</td>
                  <td className="px-6 py-3 text-right text-sm font-bold font-mono text-brand-primary">{totalWeight.toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </main>
      <footer className="text-center text-sm text-gray-500 mt-12 pb-4">
          <p>&copy; {new Date().getFullYear()} Weight Calculator App. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default PreviewPage;
