import { Eye, BarChart3, Shield, Brain, Smartphone, Sun, Users, Scale } from 'lucide-react';

export function InnovationPage() {
  const innovations = [
    {
      icon: Eye,
      title: 'Verify-My-Vote',
      description: 'Check that your vote was counted without revealing your choice. Use your encrypted receipt ID to verify your vote exists in the public ledger.',
      benefits: ['Anonymous verification', 'Real-time checking', 'Mathematical proof', 'Public transparency'],
    },
    {
      icon: BarChart3,
      title: 'Public Integrity Dashboard',
      description: 'Real-time visualization of voting statistics, system health, and security metrics accessible to everyone.',
      benefits: ['Live participation stats', 'System uptime monitoring', 'Security event tracking', 'Transparent reporting'],
    },
    {
      icon: Shield,
      title: 'Election Replay Audit Mode',
      description: 'Independent auditors can replay the entire election process to verify integrity without accessing individual votes.',
      benefits: ['Complete audit trail', 'Reproducible results', 'Independent verification', 'Fraud detection'],
    },
    {
      icon: Brain,
      title: 'Bias & Misinformation Detection',
      description: 'AI-powered systems detect and flag misleading information, fake news, and manipulation attempts.',
      benefits: ['Real-time monitoring', 'Pattern detection', 'Automated flagging', 'Fact-checking integration'],
    },
    {
      icon: Smartphone,
      title: 'Disposable Digital Voting ID',
      description: 'One-time use cryptographic tokens that self-destruct after voting, preventing vote tracking or linking.',
      benefits: ['Maximum privacy', 'Auto-deletion', 'Untraceable', 'Coercion-proof'],
    },
    {
      icon: Users,
      title: 'Guardian-Assist Mode',
      description: 'Elderly or disabled voters can designate trusted assistants while maintaining vote privacy through cryptographic separation.',
      benefits: ['Assisted voting', 'Privacy preserved', 'Accessibility focused', 'Trust-based design'],
    },
    {
      icon: Smartphone,
      title: 'Offline + Rural Sync',
      description: 'Vote offline in areas with poor connectivity, then sync when connection is available. Kiosks provide rural access.',
      benefits: ['No internet required', 'Sync when ready', 'Rural accessibility', 'Mobile kiosks'],
    },
    {
      icon: Sun,
      title: 'Solar-Powered Kiosk Mode',
      description: 'Eco-friendly, off-grid voting stations powered by solar energy for remote and rural communities.',
      benefits: ['Green technology', 'Off-grid capability', 'Rural deployment', 'Sustainable voting'],
    },
    {
      icon: Scale,
      title: 'Judicial Oversight Console',
      description: 'Real-time monitoring dashboard for election authorities and judicial observers with audit capabilities.',
      benefits: ['Legal compliance', 'Real-time oversight', 'Dispute resolution', 'Authority access'],
    },
    {
      icon: Brain,
      title: 'Ethical AI Democracy Guardian',
      description: 'AI systems monitor for manipulation, ensure fair processes, and protect democratic principles.',
      benefits: ['Fairness monitoring', 'Manipulation detection', 'Ethical algorithms', 'Democracy protection'],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Brain className="w-20 h-20 mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl mb-4">Unique Innovation Features</h1>
          <p className="text-xl text-purple-100">
            Pioneering technologies that set new standards for digital democracy
          </p>
        </div>
      </section>

      {/* Innovations Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {innovations.map((innovation, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <innovation.icon className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl mb-2 text-slate-900">{innovation.title}</h3>
                    <p className="text-slate-600 mb-4">{innovation.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {innovation.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                      <div className="w-1.5 h-1.5 bg-purple-600 rounded-full" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4 text-slate-900">Experience the Future of Voting</h2>
          <p className="text-xl text-slate-600 mb-8">
            These innovations work together to create the most secure, transparent, and accessible voting platform ever built.
          </p>
          <a
            href="/vote"
            className="inline-block px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Try It Now
          </a>
        </div>
      </section>
    </div>
  );
}
