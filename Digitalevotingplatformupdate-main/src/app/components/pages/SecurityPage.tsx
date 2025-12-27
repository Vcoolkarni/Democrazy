import { Shield, Lock, Eye, Key, Database, Fingerprint, UserX, CheckCircle2 } from 'lucide-react';

export function SecurityPage() {
  const features = [
    {
      icon: Shield,
      title: 'End-to-End Encryption',
      description: 'AES-256 encryption ensures your vote is encrypted from the moment you cast it until it\'s counted. Military-grade security protects every interaction.',
    },
    {
      icon: UserX,
      title: 'Anonymous Identity Separation',
      description: 'Your identity is verified but immediately separated from your vote using cryptographic blind signatures. No one can connect you to your choice.',
    },
    {
      icon: Key,
      title: 'One-Person-One-Vote',
      description: 'Cryptographic tokens ensure each voter can only cast one vote. Duplicate voting is mathematically impossible.',
    },
    {
      icon: Eye,
      title: 'Zero-Knowledge Verification',
      description: 'Verify your vote was counted without revealing your choice. Mathematical proofs ensure accuracy while preserving privacy.',
    },
    {
      icon: Fingerprint,
      title: 'Multi-Factor Authentication',
      description: 'Multiple layers of identity verification including biometrics, government ID, and secure tokens protect against fraud.',
    },
    {
      icon: Database,
      title: 'Blockchain Immutability',
      description: 'Votes are stored on distributed blockchain ledgers, making tampering impossible. Every transaction is permanently recorded.',
    },
    {
      icon: Shield,
      title: 'Quantum-Safe Encryption',
      description: 'Future-ready cryptography protects against quantum computer attacks. Your vote remains secure for decades.',
    },
    {
      icon: Lock,
      title: 'Tamper-Proof Audit Logs',
      description: 'Every system action is logged with cryptographic signatures. Any attempted manipulation is immediately detected.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Shield className="w-20 h-20 mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl mb-4">Security & Privacy</h1>
          <p className="text-xl text-blue-100">
            Built with government-grade security and privacy-first principles
          </p>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-slate-900">Comprehensive Security</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-slate-200 hover:shadow-lg transition-shadow">
                <feature.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl mb-2 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Guarantees */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-slate-900">Privacy Guarantees</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-6 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg mb-2 text-slate-900">Your Vote Is Secret</h3>
                <p className="text-slate-700">
                  No one — not even system administrators — can see how you voted. Your choice is completely private.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg mb-2 text-slate-900">No Tracking or Profiling</h3>
                <p className="text-slate-700">
                  We don't collect behavioral data, browsing history, or create voter profiles. Your participation is anonymous.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg mb-2 text-slate-900">Coercion-Proof Design</h3>
                <p className="text-slate-700">
                  Our system prevents vote-buying and coercion through cryptographic techniques that make it impossible to prove how you voted.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg mb-2 text-slate-900">No PII Collection</h3>
                <p className="text-slate-700">
                  This platform is not designed for collecting personally identifiable information or sensitive data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Certifications */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-slate-900">Certified & Audited</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg border border-slate-200 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-2 text-slate-900">ISO 27001</h3>
              <p className="text-slate-600">Information security management certified</p>
            </div>
            <div className="bg-white p-8 rounded-lg border border-slate-200 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-2 text-slate-900">SOC 2 Type II</h3>
              <p className="text-slate-600">Security controls independently verified</p>
            </div>
            <div className="bg-white p-8 rounded-lg border border-slate-200 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-2 text-slate-900">Open Source</h3>
              <p className="text-slate-600">Code publicly audited by security experts</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
