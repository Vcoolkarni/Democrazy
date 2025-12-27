import { Volume2, Eye, Palette, Heart, Smartphone } from 'lucide-react';

export function AccessibilityPage() {
  const features = [
    {
      icon: Volume2,
      title: 'Voice Navigation',
      description: 'Complete voice-guided voting experience with natural language commands.',
      details: ['Screen reader compatible', 'Voice commands', 'Audio feedback', 'Multi-language support'],
    },
    {
      icon: Eye,
      title: 'Text-to-Speech Ballots',
      description: 'Every element can be read aloud with adjustable speech rate and voice options.',
      details: ['Candidate descriptions', 'Instructions spoken', 'Confirmation readback', 'Custom voice settings'],
    },
    {
      icon: Palette,
      title: 'Color-Blind Safe Palette',
      description: 'Carefully designed colors that work for all types of color vision deficiency.',
      details: ['High contrast mode', 'Pattern differentiation', 'Symbol-based indicators', 'Customizable themes'],
    },
    {
      icon: Smartphone,
      title: 'Low-Literacy Icon Mode',
      description: 'Visual symbols and simplified language for users with reading difficulties.',
      details: ['Picture ballots', 'Simple language', 'Icon navigation', 'Step-by-step guidance'],
    },
    {
      icon: Heart,
      title: 'Stress-Free UI Mode',
      description: 'Calming interface with reduced complexity for users who feel overwhelmed.',
      details: ['Simplified layout', 'Gentle colors', 'Clear instructions', 'No time pressure'],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-green-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Heart className="w-20 h-20 mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl mb-4">Accessibility</h1>
          <p className="text-xl text-green-100">
            Voting made accessible for everyone, regardless of ability
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-slate-200">
                <feature.icon className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-xl mb-2 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600 mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, i) => (
                    <li key={i} className="text-sm text-slate-700 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
