import React from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const Terms: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in" id="terms-page-root">
      
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-100 italic">Terms of Service</h1>
        <p className="text-sm text-slate-400 mt-1">Effective Date: May 23, 2026 • ToolsNovaBook Services Agreement</p>
      </div>

      <article className="text-sm text-slate-355 space-y-6 leading-relaxed font-sans font-light">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-205">1. Authorized Platform Use</h2>
          <p>
            By accessing ToolsNovaBook, you receive an open, non-commercial, revocable license to utilize our converters, encoders, calculations engines, and utilities. You are strictly forbidden from writing automation bots to scrape or spam the application canvas pipelines.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-205">2. Client Processing Responsibility</h2>
          <p>
            All file computations are performed natively inside your browser. Users acknowledge responsibility for preserving backups of their private folders or images before running converters or compressions, as we cannot fetch or restore files.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-205">3. General Warranties Exclusion</h2>
          <p>
            ToolsNovaBook resources are provided "as-is" without explicit or implied guarantees regarding uptime, speed caps, or algorithm perfection. While we strive to execute all calculations with precision, we do not accept liability for file output variances.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-205">4. Future Adjustments and Terms</h2>
          <p>
            We reserve rights to optimize visual elements, remove legacy utilities, or structure monetization banner placeholder frames as system expansions warrant. Continued visits imply agreement with active terms guidelines.
          </p>
        </section>
      </article>

    </div>
  );
};
