import React from 'react';
import { BloodGroups } from '../types';

export const RescueView: React.FC = () => {
  const params = new URLSearchParams(window.location.search);
  
  const getVal = (key: string) => {
    const v = params.get(key);
    return (v && v !== 'null' && v !== 'undefined' && v.trim() !== '') ? decodeURIComponent(v) : null;
  };

  const name = getVal('n') || 'Unknown Patient';
  const blood = getVal('bg') || '--';
  const allergies = getVal('al');
  const contact = getVal('ec') || '';
  const chronic = getVal('cc') || 'None Reported';
  const meds = getVal('m') || 'None Reported';
  const bmi = getVal('bmi') || '--';
  const age = getVal('a') || '--';
  const gender = getVal('g') || 'N/A';

  const hasCriticalAllergy = allergies && !['none', 'no', 'n/a'].includes(allergies.toLowerCase().trim());

  const handleCall = () => {
    if (contact) window.location.href = `tel:${contact.replace(/\D/g, '')}`;
  };

  const handleSMS = () => {
    if (contact) {
      const msg = `BioSync Emergency: I am responding to ${name}. Info: Blood ${blood}, Allergies: ${allergies || 'None'}.`;
      window.location.href = `sms:${contact.replace(/\D/g, '')}?body=${encodeURIComponent(msg)}`;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans pb-44 selection:bg-red-500">
      {/* Critical Alert Header */}
      {hasCriticalAllergy && (
        <div className="bg-red-600 animate-pulse py-6 px-4 sticky top-0 z-[100] text-center shadow-2xl border-b-4 border-red-800">
          <h2 className="font-black text-2xl uppercase tracking-[0.2em] flex items-center justify-center gap-3">
            <span>⚠️</span> CRITICAL ALLERGY: {allergies?.toUpperCase()} <span>⚠️</span>
          </h2>
        </div>
      )}

      <main className="container mx-auto max-w-lg px-6 py-10 space-y-8">
        {/* Identity Section */}
        <section className="bg-zinc-900 rounded-[3rem] p-10 border-l-[12px] border-red-600 shadow-2xl">
          <span className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">Rescue Identity</span>
          <h1 className="text-5xl font-black uppercase tracking-tighter leading-none mb-8">{name}</h1>
          
          <div className="flex justify-between items-center py-6 border-y border-white/5">
            <div>
              <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Age / Sex</span>
              <p className="text-3xl font-black">{age} <span className="text-slate-600">/</span> {gender[0]}</p>
            </div>
            <div className="text-right">
              <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Blood Type</span>
              <p className="text-7xl font-black text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.4)]">{blood}</p>
            </div>
          </div>
        </section>

        {/* Actionable Medical Data */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-red-600/10 border-4 border-red-600 rounded-[2.5rem] p-8">
            <span className="block text-[10px] font-black text-red-500 uppercase tracking-[0.3em] mb-3">Allergies</span>
            <p className="text-3xl font-black text-red-100 leading-tight">{allergies || 'NONE REPORTED'}</p>
          </div>

          <div className="bg-yellow-600/10 border-4 border-yellow-600 rounded-[2.5rem] p-8">
            <span className="block text-[10px] font-black text-yellow-500 uppercase tracking-[0.3em] mb-3">Chronic Conditions</span>
            <p className="text-3xl font-black text-yellow-50 leading-tight">{chronic}</p>
          </div>

          <div className="bg-blue-600/10 border-4 border-blue-600 rounded-[2.5rem] p-8">
             <span className="block text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-4">Vitals / BMI</span>
             <div className="flex justify-between items-end">
                <div>
                   <span className="text-4xl font-black">{bmi}</span>
                   <span className="text-[10px] font-black uppercase tracking-widest ml-2 opacity-40">BMI Score</span>
                </div>
                <div className="text-right text-[12px] font-bold text-blue-300 uppercase tracking-widest">
                  H: {getVal('ht')}cm<br/>W: {getVal('wt')}kg
                </div>
             </div>
          </div>

          <div className="bg-emerald-600/10 border-4 border-emerald-600 rounded-[2.5rem] p-8">
            <span className="block text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em] mb-3">Current Medications</span>
            <p className="text-2xl font-black text-emerald-50 leading-tight">{meds}</p>
          </div>
        </div>
      </main>

      {/* Emergency Contact Hub */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-zinc-950/90 backdrop-blur-3xl border-t border-white/10 z-[200]">
        <div className="container mx-auto max-w-lg space-y-4">
          <button 
            onClick={handleSMS}
            className="w-full bg-yellow-500 text-black py-5 rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-yellow-400 transition-all active:scale-95"
          >
            Send SOS SMS
          </button>
          <button 
            onClick={handleCall}
            className="w-full bg-red-600 text-white py-7 rounded-2xl font-black text-3xl uppercase tracking-tighter shadow-[0_20px_50px_rgba(220,38,38,0.3)] animate-pulse hover:bg-red-500 transition-all active:scale-95 flex items-center justify-center gap-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Call Emergency
          </button>
        </div>
      </div>
    </div>
  );
};