import { FileText, AlertCircle, CheckCircle2, Book } from 'lucide-react';

export function TransparencyPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <FileText className="w-20 h-20 mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl mb-4">Transparency</h1>
          <p className="text-xl text-blue-100">
            Open, honest, and accountable democratic processes
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white p-8 rounded-lg border border-slate-200">
            <div className="flex items-start gap-4">
              <FileText className="w-8 h-8 text-blue-600 flex-shrink-0" />
              <div>
                <h2 className="text-2xl mb-4 text-slate-900">Public Security Reports</h2>
                <p className="text-slate-600 mb-4">
                  Regular security audits and penetration test results are published for public review.
                </p>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Quarterly security audits
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Independent penetration testing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Open source code review
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg border border-slate-200">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-8 h-8 text-amber-600 flex-shrink-0" />
              <div>
                <h2 className="text-2xl mb-4 text-slate-900">Public Risk Log</h2>
                <p className="text-slate-600 mb-4">
                  Non-sensitive security events and system issues are documented publicly.
                </p>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Incident response reports
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    System downtime logs
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Security patch history
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg border border-slate-200">
            <div className="flex items-start gap-4">
              <Book className="w-8 h-8 text-purple-600 flex-shrink-0" />
              <div>
                <h2 className="text-2xl mb-4 text-slate-900">Compliance & Ethics</h2>
                <p className="text-slate-600 mb-4">
                  Our commitment to ethical practices and regulatory compliance.
                </p>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    GDPR compliant
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Election law adherence
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Ethical AI principles
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Non-partisan commitment
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-8 text-slate-900">Citizen FAQ</h2>
          <div className="space-y-4">
            <details className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <summary className="text-lg cursor-pointer text-slate-900">
                How do I verify the election results?
              </summary>
              <p className="mt-3 text-slate-600">
                Visit our public verification portal where you can check vote tallies and audit trails using your receipt ID.
              </p>
            </details>
            <details className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <summary className="text-lg cursor-pointer text-slate-900">
                Who audits the system?
              </summary>
              <p className="mt-3 text-slate-600">
                Independent security firms, election authorities, and open source community members conduct regular audits.
              </p>
            </details>
            <details className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <summary className="text-lg cursor-pointer text-slate-900">
                How is vote manipulation prevented?
              </summary>
              <p className="mt-3 text-slate-600">
                Blockchain technology, cryptographic signatures, and distributed storage make vote manipulation mathematically impossible.
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}
