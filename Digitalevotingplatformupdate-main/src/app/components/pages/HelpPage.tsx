import { HelpCircle, Phone, Mail, MessageCircle, BookOpen, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HelpPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-teal-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <HelpCircle className="w-20 h-20 mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl mb-4">Help & Support</h1>
          <p className="text-xl text-teal-100">
            We're here to help you every step of the way
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-slate-900">Get Help</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg border border-slate-200 text-center">
              <Phone className="w-12 h-12 text-teal-600 mx-auto mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Phone Support</h3>
              <p className="text-slate-600 mb-4">24/7 helpline available</p>
              <p className="text-lg">1-800-VOTE-SEC</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200 text-center">
              <Mail className="w-12 h-12 text-teal-600 mx-auto mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Email Support</h3>
              <p className="text-slate-600 mb-4">Response within 2 hours</p>
              <a href="mailto:support@securevote.org" className="text-teal-600 hover:underline">
                support@securevote.org
              </a>
            </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200 text-center">
              <MessageCircle className="w-12 h-12 text-teal-600 mx-auto mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Live Chat</h3>
              <p className="text-slate-600 mb-4">Instant messaging support</p>
              <button className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
                Start Chat
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-slate-900">Guides & Tutorials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <BookOpen className="w-8 h-8 text-teal-600 mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">First-Time Voter Guide</h3>
              <p className="text-slate-600 mb-4">
                Step-by-step instructions for casting your first digital vote.
              </p>
              <a href="#" className="text-teal-600 hover:underline">Read Guide →</a>
            </div>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <PlayCircle className="w-8 h-8 text-teal-600 mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Video Tutorials</h3>
              <p className="text-slate-600 mb-4">
                Watch detailed video guides on using the platform.
              </p>
              <a href="#" className="text-teal-600 hover:underline">Watch Videos →</a>
            </div>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <BookOpen className="w-8 h-8 text-teal-600 mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Accessibility Guide</h3>
              <p className="text-slate-600 mb-4">
                Learn how to use assistive features and accessibility options.
              </p>
              <Link to="/accessibility" className="text-teal-600 hover:underline">Learn More →</Link>
            </div>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <BookOpen className="w-8 h-8 text-teal-600 mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Security FAQ</h3>
              <p className="text-slate-600 mb-4">
                Common questions about security and privacy.
              </p>
              <Link to="/security" className="text-teal-600 hover:underline">Read FAQ →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mock Election Practice */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <PlayCircle className="w-16 h-16 text-teal-600 mx-auto mb-6" />
          <h2 className="text-3xl mb-4 text-slate-900">Practice Voting</h2>
          <p className="text-xl text-slate-600 mb-8">
            Try a mock election to familiarize yourself with the process. No real votes will be cast.
          </p>
          <Link
            to="/vote"
            className="inline-block px-8 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          >
            Start Practice Election
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <details className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <summary className="text-lg cursor-pointer text-slate-900">
                What do I need to vote?
              </summary>
              <p className="mt-3 text-slate-600">
                A valid voter ID, government-issued identification, and internet access. Offline voting options are also available at designated kiosks.
              </p>
            </details>
            <details className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <summary className="text-lg cursor-pointer text-slate-900">
                Can I change my vote after submitting?
              </summary>
              <p className="mt-3 text-slate-600">
                No, once submitted, votes are final to ensure integrity. Please review carefully before confirming.
              </p>
            </details>
            <details className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <summary className="text-lg cursor-pointer text-slate-900">
                Is my vote really anonymous?
              </summary>
              <p className="mt-3 text-slate-600">
                Yes, absolutely. Your identity is verified but immediately separated from your vote using cryptographic techniques.
              </p>
            </details>
            <details className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <summary className="text-lg cursor-pointer text-slate-900">
                What if I encounter technical issues?
              </summary>
              <p className="mt-3 text-slate-600">
                Contact our 24/7 helpline at 1-800-VOTE-SEC or use the live chat for immediate assistance.
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}
