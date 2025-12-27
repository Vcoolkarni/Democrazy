import { Link } from 'react-router-dom';
import { Shield, Lock, Eye, Users, CheckCircle2, ChevronRight } from 'lucide-react';

export function HomePage() {
  const benefits = [
    { icon: Shield, title: 'Security', desc: 'Military-grade encryption' },
    { icon: Lock, title: 'Privacy', desc: 'Anonymous voting system' },
    { icon: Eye, title: 'Transparency', desc: 'Verifiable audit trail' },
    { icon: Users, title: 'Accessibility', desc: 'Inclusive for everyone' },
    { icon: CheckCircle2, title: 'Trust', desc: 'Independently audited' },
    { icon: CheckCircle2, title: 'Reliability', desc: '99.99% uptime' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
              <Shield className="w-4 h-4" />
              <span>Secure Digital Voting Platform</span>
            </div>
            <h1 className="text-5xl mb-6 text-slate-900">
              Private, Verifiable & Transparent
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Experience the future of democratic participation with our government-grade digital voting platform.
              Designed for security, accessibility, and trust.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/vote"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                Vote Now
                <ChevronRight className="w-5 h-5" />
              </Link>
              <Link
                to="/how-it-works"
                className="px-8 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Learn More
              </Link>
              <Link
                to="/admin"
                className="px-8 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl mb-12 text-slate-900">Key Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="p-6 border border-slate-200 rounded-lg hover:shadow-lg transition-shadow">
                <benefit.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl mb-2 text-slate-900">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl mb-12 text-slate-900">Trust & Transparency</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg border border-slate-200">
              <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">ISO 27001 Certified</h3>
              <p className="text-slate-600">International security standards compliance</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg border border-slate-200">
              <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Open Source Audited</h3>
              <p className="text-slate-600">Independently verified code transparency</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg border border-slate-200">
              <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Zero Knowledge Proof</h3>
              <p className="text-slate-600">Mathematical verification without revealing votes</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Ready to Participate?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join millions of citizens using secure digital voting for elections worldwide.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/vote"
              className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Start Voting
            </Link>
            <Link
              to="/help"
              className="px-8 py-3 border border-white text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get Help
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
