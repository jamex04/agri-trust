import React, { useState } from 'react';

// Mock verification function - replace with actual Aleo SDK call
const verifyProofAPI = async (proof: string) => {
    console.log('Verifying proof:', proof);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real app, the Aleo SDK returns true or false
    if (proof.startsWith('mock_proof_string_')) {
        return true;
    }
    return false;
};

// --- FIX IS HERE ---
// The 'export' keyword makes this file a module.
export const VerifyProofPage = () => {
    const [proof, setProof] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [verificationResult, setVerificationResult] = useState<'valid' | 'invalid' | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleVerifyProof = async () => {
        setIsLoading(true);
        setVerificationResult(null);
        setError(null);

        try {
            const isValid = await verifyProofAPI(proof);
            setVerificationResult(isValid ? 'valid' : 'invalid');
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("An unknown error occurred during verification.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-gray-700 mb-1">Verify a Farmer's Eligibility</h2>
            <p className="text-gray-500 mb-6">Paste the proof string received from the farmer to verify their claim.</p>

            <div className="space-y-4">
                <div>
                    <label htmlFor="proofString" className="block text-sm font-medium text-gray-700 mb-1">
                        Proof String
                    </label>
                    <textarea
                        id="proofString"
                        rows={5}
                        value={proof}
                        onChange={(e) => setProof(e.target.value)}
                        placeholder="Paste the long proof string here..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
                    />
                </div>
                <button
                    onClick={handleVerifyProof}
                    disabled={isLoading || !proof}
                    className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center transition-all"
                >
                    {isLoading ? 'Verifying...' : 'Verify Proof'}
                </button>
            </div>

            {error && (
                <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
                    <strong>Error:</strong> {error}
                </div>
            )}

            {verificationResult && !error && (
                <div className="mt-8 border-t pt-6">
                    {verificationResult === 'valid' && (
                        <div className="p-4 bg-green-100 border border-green-400 text-green-800 rounded-md text-center">
                            <h3 className="font-bold text-xl">✅ Verified: This farmer is eligible.</h3>
                        </div>
                    )}
                    {verificationResult === 'invalid' && (
                        <div className="p-4 bg-red-100 border border-red-400 text-red-800 rounded-md text-center">
                            <h3 className="font-bold text-xl">❌ Not Valid: The proof is incorrect or has been tampered with.</h3>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

