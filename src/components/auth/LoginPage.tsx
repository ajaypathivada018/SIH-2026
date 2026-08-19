import React, { useState } from 'react';
import { useAuth, DEMO_ACCOUNTS } from '../../context/AuthContext';
import type { UserRole } from '../../types/auth';

import {
  Recycle,
  ShieldCheck,
  Building2,
  Truck,
  UserCheck,
  Sparkles,
  ArrowRight,
  Lock,
  Mail,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, loginAsDemoRole } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('citizen');
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [resetMessage, setResetMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    login(email, selectedRole);
  };

  const roleIcons = {
    citizen: <UserCheck className="w-5 h-5 text-emerald-600" />,
    collector: <Truck className="w-5 h-5 text-blue-600" />,
    ward_member: <Building2 className="w-5 h-5 text-amber-600" />,
    admin: <ShieldCheck className="w-5 h-5 text-indigo-600" />
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between font-sans relative overflow-hidden">
      {/* Background Graphic Accents */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* Top Municipal Banner Header */}
      <header className="bg-slate-900 text-white px-6 py-3 border-b border-slate-800 flex items-center justify-between text-xs sm:text-sm z-10">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-medium text-slate-300">Swachh Bharat Municipal Corporation Portal</span>
        </div>
        <div className="hidden md:flex items-center space-x-6 text-slate-400">
          <span>Toll-Free Helpline: 1800-11-2026</span>
          <span className="border-l border-slate-700 h-4 inline-block" />
          <span>Municipal Portal v2.4</span>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 z-10">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Info Panel - Eco Branding */}
          <div className="lg:col-span-6 bg-gradient-to-br from-emerald-800 via-teal-900 to-slate-900 rounded-3xl p-8 lg:p-10 text-white shadow-2xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10 translate-x-10 -translate-y-10">
              <Recycle className="w-96 h-96 text-emerald-400" />
            </div>

            <div>
              {/* App Brand Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center backdrop-blur-md shadow-inner">
                  <Recycle className="w-7 h-7 text-emerald-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center space-x-2">
                    <span>SMARTWARD</span>
                  </h1>
                  <p className="text-xs text-emerald-300 font-semibold tracking-wider uppercase">
                    Smart Waste & Segregation Compliance System
                  </p>
                </div>
              </div>

              <div className="space-y-4 my-8">
                <h2 className="text-2xl font-bold leading-snug">
                  Transforming Municipal Waste Management with Real-Time Compliance
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Connecting citizens, sanitation collectors, ward councillors, and municipal administration on a unified smart city compliance network.
                </p>
              </div>

              {/* System Pillars */}
              <div className="grid grid-cols-2 gap-4 my-6">
                <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                  <div className="text-emerald-400 font-bold text-lg mb-0.5">99.4%</div>
                  <div className="text-xs text-slate-300">Segregation Accuracy</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                  <div className="text-blue-400 font-bold text-lg mb-0.5">24 Wards</div>
                  <div className="text-xs text-slate-300">Real-time Coverage</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                  <div className="text-amber-400 font-bold text-lg mb-0.5">Automated</div>
                  <div className="text-xs text-slate-300">Violation Detection</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                  <div className="text-teal-400 font-bold text-lg mb-0.5">Ward Score</div>
                  <div className="text-xs text-slate-300">Live Benchmarking</div>
                </div>
              </div>
            </div>

            {/* Bottom Footer Info */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400 inline" />
                <span>Certified Municipal Platform</span>
              </span>
              <span>Govt. Compliance Standard</span>
            </div>
          </div>

          {/* Right Panel - Login & Hackathon Quick Demo */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 flex flex-col justify-between">
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900">Portal Login</h2>
                <p className="text-slate-500 text-sm mt-1">
                  Access your role-based SmartWard administrative dashboard.
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Role selection tabs */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">
                    Select Your Login Role
                  </label>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                    {(['citizen', 'collector', 'ward_member', 'admin'] as UserRole[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setSelectedRole(r)}
                        className={`py-2 px-3 text-xs font-medium rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
                          selectedRole === r
                            ? 'bg-white text-slate-900 shadow-sm font-semibold border border-slate-200'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        {roleIcons[r]}
                        <span className="capitalize">{r.replace('_', ' ')}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Official Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={`name@smartward.gov.in`}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-medium text-slate-700">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowForgotModal(true)}
                      className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  <span>Sign In as {selectedRole.replace('_', ' ').toUpperCase()}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Hackathon Demonstration Quick Login Buttons */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Hackathon Demo Access</span>
                  </span>
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">
                    One-Click Instant Login
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {DEMO_ACCOUNTS.map((account) => (
                    <button
                      key={account.role}
                      type="button"
                      onClick={() => loginAsDemoRole(account.role)}
                      className={`p-3 rounded-xl text-left border transition-all hover:scale-[1.02] flex flex-col justify-between ${
                        account.role === 'citizen'
                          ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950 hover:bg-emerald-100/70'
                          : account.role === 'collector'
                          ? 'bg-blue-50/70 border-blue-200 text-blue-950 hover:bg-blue-100/70'
                          : account.role === 'ward_member'
                          ? 'bg-amber-50/70 border-amber-200 text-amber-950 hover:bg-amber-100/70'
                          : 'bg-indigo-50/70 border-indigo-200 text-indigo-950 hover:bg-indigo-100/70'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-xs">{account.label}</span>
                        {roleIcons[account.role]}
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium truncate">
                        {account.user.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Register Prompt */}
            <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
              New property owner or citizen?{' '}
              <button
                type="button"
                onClick={() => setShowRegisterModal(true)}
                className="font-bold text-emerald-600 hover:text-emerald-700 hover:underline"
              >
                Register New Property / User
              </button>
            </div>
          </div>

        </div>
      </main>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-slate-900">Forgot Password</h3>
              <button
                onClick={() => {
                  setShowForgotModal(false);
                  setResetMessage('');
                }}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>
            <p className="text-slate-600 text-sm mb-4">
              Enter your registered municipal email address. We will send a secure password reset link verified by your Ward Office.
            </p>
            {resetMessage ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-xs flex items-center space-x-2 mb-4">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>{resetMessage}</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setResetMessage('Reset instructions have been sent to your email.');
                }}
                className="space-y-4"
              >
                <input
                  type="email"
                  required
                  placeholder="name@smartward.gov.in"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition"
                >
                  Send Reset Link
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-slate-900">Register Citizen / Property</h3>
              <button
                onClick={() => setShowRegisterModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>
            <p className="text-slate-600 text-sm mb-4">
              Connect your municipal Tax Property ID with SmartWard for waste collection tracking.
            </p>
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl text-xs text-blue-800 flex items-start space-x-2 mb-4">
              <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>For Hackathon evaluation, click any <b>Demo Access</b> button on the login screen to explore instant role dashboards.</span>
            </div>
            <button
              onClick={() => {
                setShowRegisterModal(false);
                loginAsDemoRole('citizen');
              }}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition"
            >
              Continue with Quick Citizen Demo
            </button>
          </div>
        </div>
      )}

      {/* Municipal Footer Bar */}
      <footer className="bg-slate-900 text-slate-400 py-3 px-6 text-center text-xs border-t border-slate-800">
        SmartWard Municipal Waste Management System © 2026. All Rights Reserved. Swachh Bharat Smart City Initiative.
      </footer>
    </div>
  );
};
