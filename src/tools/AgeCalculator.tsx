import React, { useState, useEffect } from 'react';
import { LucideIcon } from '../components/LucideIcon';

export const AgeCalculator: React.FC = () => {
  const [birthDate, setBirthDate] = useState('1998-05-15');
  const [referenceDate, setReferenceDate] = useState('2026-05-23'); // matches CURRENT_TIME
  const [ageDetails, setAgeDetails] = useState<{
    years: number;
    months: number;
    days: number;
    totalMonths: number;
    totalWeeks: number;
    totalDays: number;
    totalHours: number;
    totalMinutes: number;
    nextBirthdayDays: number;
    zodiac: string;
    zodiacSymbol: string;
  } | null>(null);

  useEffect(() => {
    calculateAge();
  }, [birthDate, referenceDate]);

  const calculateAge = () => {
    const birth = new Date(birthDate);
    const ref = new Date(referenceDate);

    if (isNaN(birth.getTime()) || isNaN(ref.getTime()) || birth > ref) {
      setAgeDetails(null);
      return;
    }

    let years = ref.getFullYear() - birth.getFullYear();
    let months = ref.getMonth() - birth.getMonth();
    let days = ref.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(ref.getFullYear(), ref.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const differenceMs = ref.getTime() - birth.getTime();
    const totalDays = Math.floor(differenceMs / (1000 * 60 * 60 * 24));
    const totalMonths = (years * 12) + months;
    const totalWeeks = Math.floor(totalDays / 7);
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    // Next birthday calculation
    const nextBirthdayYear = ref.getMonth() > birth.getMonth() || (ref.getMonth() === birth.getMonth() && ref.getDate() >= birth.getDate())
      ? ref.getFullYear() + 1
      : ref.getFullYear();

    const nextBirthday = new Date(nextBirthdayYear, birth.getMonth(), birth.getDate());
    const nextBdayDiffMs = nextBirthday.getTime() - ref.getTime();
    const nextBirthdayDays = Math.ceil(nextBdayDiffMs / (1000 * 60 * 60 * 24));

    // Zodiac evaluation helper
    const getZodiac = (date: Date) => {
      const month = date.getMonth() + 1;
      const day = date.getDate();

      if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return { label: 'Aries', glyph: '♈' };
      if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return { label: 'Taurus', glyph: '♉' };
      if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return { label: 'Gemini', glyph: '♊' };
      if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return { label: 'Cancer', glyph: '♋' };
      if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return { label: 'Leo', glyph: '♌' };
      if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return { label: 'Virgo', glyph: '♍' };
      if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return { label: 'Libra', glyph: '♎' };
      if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return { label: 'Scorpio', glyph: '♏' };
      if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return { label: 'Sagittarius', glyph: '♐' };
      if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return { label: 'Capricorn', glyph: '♑' };
      if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return { label: 'Aquarius', glyph: '♒' };
      return { label: 'Pisces', glyph: '♓' };
    };

    const zodiacInfo = getZodiac(birth);

    setAgeDetails({
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      totalDays,
      totalHours,
      totalMinutes,
      nextBirthdayDays,
      zodiac: zodiacInfo.label,
      zodiacSymbol: zodiacInfo.glyph,
    });
  };

  return (
    <div className="space-y-6" id="age-calculator-root">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl border border-slate-700/50 bg-slate-900/40 p-5 md:p-6 backdrop-blur">
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">Input Your Birthdate</label>
          <div className="relative">
            <span className="absolute left-3.5 top-3 text-slate-500 font-bold">
              <LucideIcon name="Calendar" size={16} />
            </span>
            <input
              type="date"
              className="w-full rounded-lg border border-slate-700/60 bg-slate-950 pl-11 pr-4 py-2.5 text-sm text-slate-100 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 font-mono"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              id="age-birth-date"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">Reference Date (Default Today)</label>
          <div className="relative">
            <span className="absolute left-3.5 top-3 text-slate-500 font-bold">
              <LucideIcon name="Clock" size={16} />
            </span>
            <input
              type="date"
              className="w-full rounded-lg border border-slate-700/60 bg-slate-950 pl-11 pr-4 py-2.5 text-sm text-slate-100 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 font-mono"
              value={referenceDate}
              onChange={(e) => setReferenceDate(e.target.value)}
              id="age-reference-date"
            />
          </div>
        </div>
      </div>

      {ageDetails ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="age-results-panels">
          {/* Main lifespan numbers */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-5 md:p-6 text-center shadow">
              <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider mb-2">Calculated Complete Lifespan</span>
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-1">
                <div className="flex flex-col items-center">
                  <span className="text-3xl md:text-4xl font-black text-violet-400 font-mono">{ageDetails.years}</span>
                  <span className="text-[10px] text-slate-500 font-bold mt-1">Years</span>
                </div>
                <div className="text-slate-600 font-black text-2xl">•</div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl md:text-4xl font-black text-violet-400 font-mono">{ageDetails.months}</span>
                  <span className="text-[10px] text-slate-500 font-bold mt-1">Months</span>
                </div>
                <div className="text-slate-600 font-black text-2xl">•</div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl md:text-4xl font-black text-violet-400 font-mono">{ageDetails.days}</span>
                  <span className="text-[10px] text-slate-500 font-bold mt-1">Days</span>
                </div>
              </div>
            </div>

            {/* Breakdown detailed numbers list */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-5">
              <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider mb-4 border-b border-slate-800/80 pb-2">Cumulative Lifespan Durations</span>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 font-mono text-center">
                <div className="p-3 bg-slate-900/30 rounded-lg">
                  <span className="text-sm font-extrabold text-slate-200 block">{ageDetails.totalMonths.toLocaleString()}</span>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mt-1">Total Months</p>
                </div>
                <div className="p-3 bg-slate-900/30 rounded-lg">
                  <span className="text-sm font-extrabold text-slate-200 block">{ageDetails.totalWeeks.toLocaleString()}</span>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mt-1">Total Weeks</p>
                </div>
                <div className="p-3 bg-slate-900/30 rounded-lg">
                  <span className="text-sm font-extrabold text-slate-200 block">{ageDetails.totalDays.toLocaleString()}</span>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mt-1">Total Days</p>
                </div>
                <div className="p-3 bg-slate-900/30 rounded-lg">
                  <span className="text-sm font-extrabold text-slate-200 block">{ageDetails.totalHours.toLocaleString()}</span>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mt-1">Total Hours</p>
                </div>
                <div className="p-3 bg-slate-900/30 rounded-lg col-span-2 md:col-span-2">
                  <span className="text-sm font-extrabold text-slate-200 block">{ageDetails.totalMinutes.toLocaleString()}</span>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mt-1">Total Minutes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Celestial / COUNTDOWN Block */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 border border-slate-800 bg-slate-950/80 rounded-xl space-y-4">
            <div className="text-center">
              <span className="text-xs uppercase font-medium tracking-widest text-violet-400">Next Celebration Milestone</span>
              <div className="mt-4 flex flex-col items-center">
                <div className="p-3 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 mb-2">
                  <LucideIcon name="Clock" size={24} />
                </div>
                <span className="text-3xl font-extrabold text-slate-100 font-mono tracking-tight">{ageDetails.nextBirthdayDays}</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-1 font-bold">Days until your next birthday</span>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 text-center">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-2">Zodiac & Astrological Node</span>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl text-violet-400">{ageDetails.zodiacSymbol}</span>
                <span className="text-sm font-bold text-slate-200">{ageDetails.zodiac} Alignment</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-10 border border-slate-800 rounded-xl bg-slate-950/50 text-center flex flex-col items-center justify-center" id="age-calculator-error">
          <LucideIcon name="AlertCircle" className="text-amber-500 mb-2" size={32} />
          <h4 className="text-sm font-semibold text-slate-300">Invalid Date Configuration</h4>
          <p className="text-xs text-slate-500 max-w-[280px] mt-1 leading-relaxed">
            Please ensure you have configured a valid birth date that occurs chronologically prior to the reference assessment date.
          </p>
        </div>
      )}
    </div>
  );
};
