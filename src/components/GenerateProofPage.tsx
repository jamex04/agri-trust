import React, { useState } from 'react';

// Mock function to simulate API call - replace with actual Aleo SDK call
const generateProofAPI = async (farmSize: number, isCoopMember: boolean) => {
  console.log('Generating proof for:', { farmSize, isCoopMember });
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2500)); 
  
  // In a real app, this will be the proof returned by the Aleo SDK
  if (farmSize < 0) throw new Error("Farm size cannot be negative.");
  
  return `mock_proof_string_${Date.now()}_farmSize_${farmSize}_isCoop_${isCoopMember}`;
};


export const GenerateProofPage = () => {
  const [farmSize, setFarmSize] = useState('');
  const [isCoopMember, setIsCoopMember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedProof, setGeneratedProof] = useState<string | null>(null);

  const handleGenerateProof = async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedProof(null);

    try {
      const proof = await generateProofAPI(Number(farmSize), isCoopMember);
      setGeneratedProof(proof);
    } catch (err) {
      // --- FIX IS HERE ---
      // We check if 'err' is an actual Error object before using its message.
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
      // --- END OF FIX ---
    } finally {
      setIsLoading(false);
    }
  };
  
  const copyToClipboard = () => {
    if (generatedProof) {
      navigator.clipboard.writeText(generatedProof);
      alert("Proof copied to clipboard!");
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-700 mb-1">Prove Your Eligibility</h2>
      <p className="text-gray-500 mb-6">Enter your private data here. It will NOT be shared, only used to generate a cryptographic proof.</p>
      
      <div className="space-y-6">
        <div>
          <label htmlFor="farmSize" className="block text-sm font-medium text-gray-700 mb-1">
            Your Farm Size (in Hectares)
          </label>
          <input
            type="number"
            id="farmSize"
            value={farmSize}
            onChange={(e) => setFarmSize(e.target.value)}
            placeholder="e.g., 1.8"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="relative flex items-start">
          <div className="flex items-center h-5">
            <input
              id="isCoopMember"
              type="checkbox"
              checked={isCoopMember}
              onChange={(e) => setIsCoopMember(e.target.checked)}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
          </div>
          <div className="ml-3 text-sm">
            <label htmlFor="isCoopMember" className="font-medium text-gray-700">
              I am a member of a registered cooperative
            </label>
          </div>
        </div>
        
        <button
          onClick={handleGenerateProof}
          disabled={isLoading || !farmSize}
          className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center transition-all"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Proof...
            </>
          ) : (
            'Generate Proof'
          )}
        </button>
      </div>

      {error && (
        <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
          <strong>Error:</strong> {error}
        </div>
      )}

      {generatedProof && (
        <div className="mt-8 border-t pt-6">
            <h3 className="text-lg font-semibold text-green-700">✅ Proof Generated Successfully!</h3>
            <p className="text-gray-500 text-sm mt-1 mb-3">Copy this proof and send it to the verifier (e.g., the OCP Agent).</p>
            <div className="bg-gray-100 p-4 rounded-md font-mono text-sm text-gray-600 break-all">
                {generatedProof}
            </div>
            <button
                onClick={copyToClipboard}
                className="mt-4 bg-gray-600 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-700"
            >
                Copy to Clipboard
            </button>
        </div>
      )}
    </div>
  );
};

