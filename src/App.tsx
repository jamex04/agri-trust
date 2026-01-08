import React, { useState } from 'react';
import { GenerateProofPage } from './components/GenerateProofPage';
import { VerifyProofPage } from './components/VerifyProofPage';

// A simple Tab component for navigation
const Tab = ({ label, isActive, onClick }: { label: string; isActive: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-lg font-medium rounded-t-lg transition-colors ${
      isActive
        ? 'bg-green-600 text-white'
        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
    }`}
  >
    {label}
  </button>
);

function App() {
  const [activeTab, setActiveTab] = useState<'generate' | 'verify'>('generate');

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-2">
            🌾 AgriTrust
          </h1>
          <p className="text-gray-600">
            Zero-Knowledge Proof System for Agricultural Supply Chain
          </p>
        </header>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-6 space-x-2">
          <Tab
            label="Generate Proof"
            isActive={activeTab === 'generate'}
            onClick={() => setActiveTab('generate')}
          />
          <Tab
            label="Verify Proof"
            isActive={activeTab === 'verify'}
            onClick={() => setActiveTab('verify')}
          />
        </div>

        {/* Content Area */}
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6">
          {activeTab === 'generate' ? <GenerateProofPage /> : <VerifyProofPage />}
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>AgriTrust - Ensuring transparency and trust in agriculture</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
