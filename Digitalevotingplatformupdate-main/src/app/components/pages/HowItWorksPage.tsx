import { UserCheck, Vote, Lock, BarChart3, CheckCircle2, ArrowRight } from 'lucide-react';

export function HowItWorksPage() {
  const steps = [
    {
      icon: UserCheck,
      title: '1. Identity Verification',
      description: 'Secure multi-factor authentication verifies your identity using government-issued credentials. Your identity is confirmed but immediately separated from your vote to ensure anonymity.',
      details: [
        'Biometric verification options',
        'Government ID validation',
        'One-time secure tokens',
        'Immediate identity-vote separation',
      ],
    },
    {
      icon: Vote,
      title: '2. Anonymous Ballot',
      description: 'Cast your vote in a completely anonymous environment. Your choice is encrypted before it leaves your device, ensuring no one can trace your vote back to you.',
      details: [
        'End-to-end encryption',
        'Anonymous voting tokens',
        'No tracking or profiling',
        'Privacy-first design',
      ],
    },
    {
      icon: Lock,
      title: '3. Encryption & Secure Storage',
      description: 'Votes are encrypted with military-grade cryptography and stored in distributed blockchain ledgers, making tampering mathematically impossible.',
      details: [
        'AES-256 encryption',
        'Blockchain immutability',
        'Distributed storage',
        'Tamper-proof sealing',
      ],
    },
    {
      icon: BarChart3,
      title: '4. Fair Counting',
      description: 'Automated counting systems tally votes with mathematical precision. Multiple independent systems verify the count to eliminate errors or manipulation.',
      details: [
        'Automated verification',
        'Multi-system cross-checking',
        'Real-time monitoring',
        'Transparent algorithms',
      ],
    },
    {
      icon: CheckCircle2,
      title: '5. Public Verification',
      description: 'After voting, you receive a unique receipt ID. Anyone can verify that votes were counted correctly without revealing individual choices.',
      details: [
        'Individual vote verification',
        'Public audit trail',
        'Zero-knowledge proofs',
        'Independent auditor access',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-4xl mb-4 text-slate-900">How It Works</h1>
          <p className="text-xl text-slate-600">
            A simple, secure, and transparent process designed for everyone
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="bg-white rounded-lg p-8 shadow-sm border border-slate-200">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl mb-3 text-slate-900">{step.title}</h2>
                    <p className="text-slate-600 mb-4">{step.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {step.details.map((detail, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-8">
                    <ArrowRight className="w-6 h-6 text-slate-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Process Diagram */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-slate-900">Simple For Everyone</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-10 h-10 text-blue-600" />
                </div>
                <div className="text-sm text-slate-700">{step.title.split('. ')[1]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-slate-900">Common Questions</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg mb-2 text-slate-900">How is my vote kept secret?</h3>
              <p className="text-slate-600">
                Your identity is verified and immediately separated from your vote. The system uses cryptographic techniques to ensure no one, including system administrators, can link you to your vote.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg mb-2 text-slate-900">Can I verify my vote was counted?</h3>
              <p className="text-slate-600">
                Yes! After voting, you receive a unique encrypted receipt ID. You can use this to verify your vote exists in the public ledger without revealing your choice.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <h3 className="text-lg mb-2 text-slate-900">What if I need help voting?</h3>
              <p className="text-slate-600">
                Our platform includes voice navigation, text-to-speech, and a guardian-assist mode for elderly or disabled voters. Help is available 24/7.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
