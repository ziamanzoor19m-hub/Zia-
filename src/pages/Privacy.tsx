import React from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const Privacy: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in" id="privacy-page-root">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-100 italic">Privacy Policy</h1>
        <p className="text-sm text-slate-400 mt-1">Effective Date: May 23, 2026 • ToolsNovaBook Client-First Systems</p>
      </div>

      <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-4 flex gap-3 text-xs leading-relaxed text-slate-300">
        <div className="text-emerald-400 shrink-0">
          <LucideIcon name="Shield" size={18} />
        </div>
        <p className="font-light">
          <strong>Ultimate Security Mandate:</strong> This platform is designed so that your documents, image files, password generations, and texts are processed entirely within local temporary sandbox containers. We never execute server uploads or track custom input queries.
        </p>
      </div>

      {/* Structured Sections list */}
      <article className="text-sm text-slate-355 space-y-6 leading-relaxed font-sans font-light">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-205">1. Zero-Telemetry Storage Models</h2>
          <p>
            When using our conversion tools, compressors, password workshops, or QR modules, no metrics elements migrate outside of your local browser cache. We do not utilize cloud servers to compile, convert, render or compress items. Your files remain yours entirely.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-205">2. Client-Side Browser Technologies</h2>
          <p>
            Our suite leverages standards-compliant HTML5 canvas elements, crypto-generation buffers, and layout coordinates designed in React. These modules instruct your device CPU and graphics adapters locally to execute computations natively. This prevents typical cybersecurity interception risks.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-205">3. Web analytics & Cookies</h2>
          <p>
            We may utilize lightweight, non-identifying cookie tokens or static analytics suites to study general platform speed, loading lags, page metrics, or system errors to improve user interfaces. Your personal identifiers are never stored.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-205">4. Compliance with GDPR / CCPA Protocols</h2>
          <p>
            Because we do not store, ingest, aggregate, or query visitor records, files, or telemetry parameters, our platform complies inherently with global European Union GDPR, California CCPA, and associated global digital protection acts. Your data boundaries are absolute.
          </p>
        </section>
      </article>

    </div>
  );
};
