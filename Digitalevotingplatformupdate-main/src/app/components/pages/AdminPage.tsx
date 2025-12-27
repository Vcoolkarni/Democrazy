import { BarChart3, Users, Shield, Activity, Lock, Eye } from 'lucide-react';

export function AdminPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Shield className="w-20 h-20 mx-auto mb-6 opacity-90" />
          <h1 className="text-4xl mb-4">Admin & Auditor Dashboard</h1>
          <p className="text-xl text-slate-300">
            Comprehensive oversight and monitoring tools
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <BarChart3 className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Live Dashboard</h3>
              <p className="text-slate-600">Real-time voting statistics and participation metrics</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <Users className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Voter Management</h3>
              <p className="text-slate-600">Role-based access control and user administration</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <Shield className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Security Monitoring</h3>
              <p className="text-slate-600">Real-time threat detection and security alerts</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <Activity className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Audit Trail</h3>
              <p className="text-slate-600">Complete system activity logs and audit records</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <Lock className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Multi-Key Approval</h3>
              <p className="text-slate-600">Distributed key management for result verification</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200">
              <Eye className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl mb-2 text-slate-900">Observer Mode</h3>
              <p className="text-slate-600">Read-only access for independent observers</p>
            </div>
          </div>

          <div className="mt-12 bg-white p-8 rounded-lg border border-slate-200 text-center">
            <h2 className="text-2xl mb-4 text-slate-900">Login Required</h2>
            <p className="text-slate-600 mb-6">
              This is a restricted area. Please authenticate with your administrator credentials.
            </p>
            <div className="max-w-md mx-auto space-y-4">
              <input
                type="text"
                placeholder="Username"
                className="w-full px-4 py-2 border border-slate-300 rounded-md"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-2 border border-slate-300 rounded-md"
              />
              <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Login
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
