import React, { useState } from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Request');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      setSubmitted(true);
      // reset fields
      setName('');
      setEmail('');
      setMessage('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fade-in" id="contact-page-root">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-extrabold text-slate-100 italic">Submit Inquiries & Suggetions</h1>
        <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
          Request additional utility tools, report scripts visual glitches, or explore enterprise integration models.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side Channel metadata */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-4">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block border-b border-slate-850 pb-1.5">Communication Channels</span>
            
            <div className="flex items-start gap-3 text-xs">
              <div className="text-violet-400 p-2 bg-slate-900 border border-slate-850 rounded-lg shrink-0">
                <LucideIcon name="Mail" size={16} />
              </div>
              <div>
                <span className="font-bold text-slate-200 block">General Support</span>
                <span className="text-slate-500 mt-0.5">support@toolsnovabook.com</span>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs">
              <div className="text-emerald-400 p-2 bg-slate-900 border border-slate-850 rounded-lg shrink-0">
                <LucideIcon name="Code" size={16} />
              </div>
              <div>
                <span className="font-bold text-slate-200 block">Engineering Pitch</span>
                <span className="text-slate-50s mt-0.5">dev-pipelines@toolsnovabook.com</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/60 bg-slate-900/15 p-5 text-center">
            <h4 className="text-xs font-bold text-slate-205">Privacy Guaranteed</h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              We never collect or aggregate communication details outside of evaluating requested tool behaviors.
            </p>
          </div>
        </div>

        {/* Right Side Form Panel */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-705/50 bg-slate-900/40 p-5 md:p-6 backdrop-blur">
          {submitted ? (
            <div className="py-12 text-center space-y-4 animate-fade-in" id="contact-success-card">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full w-fit mx-auto animate-bounce">
                <LucideIcon name="CheckCircle2" size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-205">Inquiry Dispatched Successfully!</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed font-light">
                Our tools development team has received your pitch. We regularly review community submissions.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-xs text-slate-300 font-bold hover:border-slate-650 transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" id="contact-inquiry-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-350 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-955 px-4.5 py-2.5 text-xs text-slate-150 focus:border-violet-500 focus:outline-none"
                    placeholder="e.g. Elena"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-350 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-955 px-4.5 py-2.5 text-xs text-slate-150 focus:border-violet-500 focus:outline-none"
                    placeholder="e.g. sara@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-350 mb-1.5">Reason for Inquiry</label>
                <select
                  className="w-full rounded-lg border border-slate-700 bg-slate-955 px-4.5 py-2.5 text-xs text-slate-150 focus:border-violet-500 focus:outline-none"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                >
                  <option value="Tool Request">Request a New Premium Utility</option>
                  <option value="Bug Report">Report a Script/Conversion Bug</option>
                  <option value="General Support">General Performance Feedback</option>
                  <option value="Partnership">Enterprise Integration Models</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-350 mb-1.5 font-sans">Message Detail</label>
                <textarea
                  required
                  rows={5}
                  className="w-full rounded-lg border border-slate-700 bg-slate-955 px-4.5 py-3 text-xs text-slate-150 focus:border-violet-500 focus:outline-none placeholder-slate-550 leading-relaxed"
                  placeholder="Describe your requested calculations algorithm details or conversion specs here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 active:scale-95 px-5 py-3 text-xs font-bold text-white shadow-xl shadow-indigo-500/10 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LucideIcon name="Mail" size={13} />
                  Dispatch Inquiry Sheet
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

    </div>
  );
};
