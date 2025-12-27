import { useState } from 'react';
import { CheckCircle2, Download, Shield, Lock, Eye, ChevronRight, User } from 'lucide-react';

export function VotingFlow() {
  const [step, setStep] = useState<'auth' | 'vote' | 'confirm' | 'receipt'>('auth');
  const [selectedCandidate, setSelectedCandidate] = useState<string>('');
  const [receiptId, setReceiptId] = useState<string>('');

  const candidates = [
    { id: 'candidate-a', name: 'Candidate A', party: 'Independent' },
    { id: 'candidate-b', name: 'Candidate B', party: 'Independent' },
    { id: 'candidate-c', name: 'Candidate C', party: 'Independent' },
  ];

  const handleAuth = () => {
    setStep('vote');
  };

  const handleVote = () => {
    if (selectedCandidate) {
      setStep('confirm');
    }
  };

  const handleConfirm = () => {
    // Generate mock encrypted receipt ID
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 15);
    const mockReceiptId = `VR-${timestamp}-${random}`.toUpperCase();
    setReceiptId(mockReceiptId);
    setStep('receipt');
  };

  const handleDownloadReceipt = () => {
    const receiptText = `
SECUREVOTE - VOTING CONFIRMATION RECEIPT
========================================

Your vote has been securely recorded.

Receipt ID: ${receiptId}
Timestamp: ${new Date().toLocaleString()}

IMPORTANT PRIVACY NOTICE:
- This receipt DOES NOT reveal who or what you voted for
- Use this ID to verify your vote was counted
- No one can link this receipt to your choice
- Your vote remains 100% anonymous

Verification Instructions:
1. Visit: securevote.org/verify
2. Enter your receipt ID
3. Confirm your vote exists in the public ledger

This is your proof of participation, not your vote.

========================================
    `;

    const blob = new Blob([receiptText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `voting-receipt-${receiptId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-8 flex justify-between items-center">
          {['Authenticate', 'Vote', 'Confirm', 'Receipt'].map((label, index) => (
            <div key={label} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  index <=
                  ['auth', 'vote', 'confirm', 'receipt'].indexOf(step)
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200 text-slate-400'
                }`}
              >
                {index + 1}
              </div>
              <span className="ml-2 text-sm text-slate-700 hidden sm:inline">{label}</span>
              {index < 3 && <ChevronRight className="w-5 h-5 mx-2 text-slate-400" />}
            </div>
          ))}
        </div>

        {/* Authentication Step */}
        {step === 'auth' && (
          <div className="bg-white rounded-lg p-8 shadow-sm border border-slate-200">
            <div className="text-center mb-8">
              <Shield className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl mb-2 text-slate-900">Secure Authentication</h2>
              <p className="text-slate-600">Verify your identity to proceed with voting</p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm mb-2 text-slate-700">Voter ID</label>
                <input
                  type="text"
                  placeholder="Enter your voter ID"
                  className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-slate-700">Security Code</label>
                <input
                  type="password"
                  placeholder="Enter security code"
                  className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-6">
              <p className="text-sm text-blue-900">
                <Lock className="w-4 h-4 inline mr-2" />
                Your identity will be verified and immediately separated from your vote to ensure complete anonymity.
              </p>
            </div>

            <button
              onClick={handleAuth}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Verify Identity
            </button>
          </div>
        )}

        {/* Voting Step */}
        {step === 'vote' && (
          <div className="bg-white rounded-lg p-8 shadow-sm border border-slate-200">
            <div className="text-center mb-8">
              <User className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl mb-2 text-slate-900">Cast Your Vote</h2>
              <p className="text-slate-600">Select your preferred candidate</p>
            </div>

            <div className="space-y-4 mb-6">
              {candidates.map((candidate) => (
                <button
                  key={candidate.id}
                  onClick={() => setSelectedCandidate(candidate.id)}
                  className={`w-full p-4 border-2 rounded-md text-left transition-all ${
                    selectedCandidate === candidate.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg text-slate-900">{candidate.name}</div>
                      <div className="text-sm text-slate-600">{candidate.party}</div>
                    </div>
                    {selectedCandidate === candidate.id && (
                      <CheckCircle2 className="w-6 h-6 text-blue-600" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-6">
              <p className="text-sm text-green-900">
                <Shield className="w-4 h-4 inline mr-2" />
                Your vote is encrypted before leaving your device. No one can see your choice.
              </p>
            </div>

            <button
              onClick={handleVote}
              disabled={!selectedCandidate}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Confirmation Step */}
        {step === 'confirm' && (
          <div className="bg-white rounded-lg p-8 shadow-sm border border-slate-200">
            <div className="text-center mb-8">
              <Eye className="w-16 h-16 text-amber-600 mx-auto mb-4" />
              <h2 className="text-2xl mb-2 text-slate-900">Confirm Your Vote</h2>
              <p className="text-slate-600">Review and submit your ballot</p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-md p-6 mb-6 text-center">
              <p className="text-slate-900 mb-2">You have selected:</p>
              <p className="text-2xl text-slate-900">
                {candidates.find((c) => c.id === selectedCandidate)?.name}
              </p>
              <p className="text-sm text-slate-600 mt-4">
                Once submitted, your vote cannot be changed.
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep('vote')}
                className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 transition-colors"
              >
                Go Back
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Submit Vote
              </button>
            </div>
          </div>
        )}

        {/* Receipt Step */}
        {step === 'receipt' && (
          <div className="bg-white rounded-lg p-8 shadow-sm border border-slate-200">
            <div className="text-center mb-8">
              <CheckCircle2 className="w-20 h-20 text-green-600 mx-auto mb-4" />
              <h2 className="text-3xl mb-2 text-slate-900">Vote Recorded Successfully!</h2>
              <p className="text-slate-600">Your vote has been securely recorded and encrypted</p>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg mb-4 text-slate-900">Your Verification Receipt</h3>
              <div className="bg-white p-4 rounded border border-blue-300 mb-4">
                <p className="text-sm text-slate-600 mb-2">Encrypted Receipt ID:</p>
                <p className="text-xl text-blue-600 break-all select-all">{receiptId}</p>
              </div>
              <p className="text-sm text-slate-700">Timestamp: {new Date().toLocaleString()}</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-6 space-y-2">
              <p className="text-sm text-green-900">
                <CheckCircle2 className="w-4 h-4 inline mr-2" />
                <strong>This receipt does NOT reveal who or what you voted for</strong>
              </p>
              <p className="text-sm text-green-900">
                <CheckCircle2 className="w-4 h-4 inline mr-2" />
                Use this ID to verify your vote exists in the public ledger
              </p>
              <p className="text-sm text-green-900">
                <CheckCircle2 className="w-4 h-4 inline mr-2" />
                Your vote remains 100% anonymous and private
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleDownloadReceipt}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Receipt
              </button>
              <a
                href="/"
                className="block w-full px-6 py-3 border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 transition-colors text-center"
              >
                Return to Home
              </a>
            </div>

            <div className="mt-6 p-4 bg-slate-50 rounded-md">
              <p className="text-sm text-slate-600">
                <strong>Privacy Reminder:</strong> Save this receipt securely. It's your proof of participation,
                not your vote. No one can link this receipt to your choice.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
