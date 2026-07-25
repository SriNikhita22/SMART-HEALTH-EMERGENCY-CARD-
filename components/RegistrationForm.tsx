import React, { useState, useEffect, useRef } from 'react';
import { UserHealthData, BloodGroups, UsageStatus } from '../types';

interface RegistrationFormProps {
  initialData?: UserHealthData;
  onSave: (data: UserHealthData) => void;
  onCancel?: () => void;
  theme: 'dark' | 'light';
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ initialData, onSave, onCancel, theme }) => {
  const [formData, setFormData] = useState<Partial<UserHealthData>>(
    initialData || {
      fullName: '',
      bloodGroup: '',
      allergies: '',
      chronicDiseases: '',
      currentMedications: '',
      pastSurgeries: '',
      emergencyContact: '',
      gender: '',
      height: undefined,
      weight: undefined,
      bmi: undefined,
      age: undefined,
      profileImage: undefined,
      alcoholUse: 'No',
      drugUse: 'No',
      painkillerDependence: 'No',
      smokingTobacco: 'No'
    }
  );

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const calculateBMI = (h?: number, w?: number) => {
    if (h && w && h > 0) {
      const heightInMeters = h / 100;
      const bmi = w / (heightInMeters * heightInMeters);
      return parseFloat(bmi.toFixed(1));
    }
    return undefined;
  };

  useEffect(() => {
    const newBmi = calculateBMI(formData.height, formData.weight);
    if (newBmi !== formData.bmi) {
      setFormData(prev => ({ ...prev, bmi: newBmi }));
    }
  }, [formData.height, formData.weight]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.fullName?.trim()) newErrors.fullName = "Full name required for medical records";
    if (!formData.bloodGroup) newErrors.bloodGroup = "Critical: Select Blood Group";
    
    const phoneDigits = (formData.emergencyContact || '').replace(/\D/g, '');
    if (phoneDigits.length < 8) newErrors.emergencyContact = "Invalid Contact Number";
    
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      const firstError = document.querySelector('.error-target');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return Object.keys(newErrors).length === 0;
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profileImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSave({ ...formData as UserHealthData, lastUpdated: new Date().toISOString() });
    }
  };

  const isDark = theme === 'dark';
  const sectionBg = isDark ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-200';
  const inputBase = isDark ? 'bg-black/20 border-white/10 text-white' : 'bg-white border-slate-300 text-slate-900';
  
  const labelText = isDark ? 'text-white/40' : 'text-slate-500';
  const headingText = isDark ? 'text-white' : 'text-slate-900';

  const ToggleGroup = ({ label, value, options, onChange, criticalIf }: any) => {
    const isCritical = value === criticalIf;
    return (
      <div className="space-y-3">
        <label className={`block text-[10px] font-black uppercase tracking-[0.2em] ${labelText}`}>{label}</label>
        <div className={`flex rounded-2xl p-1.5 border ${isDark ? 'bg-black/30 border-white/5' : 'bg-slate-200 border-slate-300'}`}>
          {options.map((opt: string) => (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={`flex-1 py-3 rounded-xl text-[11px] font-black transition-all uppercase tracking-widest ${
                value === opt 
                  ? (opt === criticalIf ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-blue-600 text-white shadow-lg shadow-blue-600/20') 
                  : `text-slate-400 hover:text-slate-600`
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const getBMICategory = (bmi?: number) => {
    if (!bmi) return { label: 'Awaiting Data', color: 'bg-slate-500', text: 'text-slate-500' };
    if (bmi < 18.5) return { label: 'Underweight', color: 'bg-blue-500', text: 'text-blue-500' };
    if (bmi < 25) return { label: 'Normal Range', color: 'bg-emerald-500', text: 'text-emerald-500' };
    if (bmi < 30) return { label: 'Overweight', color: 'bg-yellow-500', text: 'text-yellow-600' };
    return { label: 'Clinical Obesity', color: 'bg-red-600', text: 'text-red-600' };
  };

  const bmiCat = getBMICategory(formData.bmi);

  return (
    <form onSubmit={handleSubmit} className="space-y-10 animate-in fade-in zoom-in-95 duration-500">
      
      {/* 1. Identity Segment */}
      <div className={`glass p-8 md:p-12 rounded-[3rem] ${sectionBg}`}>
        <div className="flex flex-col md:flex-row items-center gap-10 mb-10">
          <div className="relative group">
            <div className={`w-44 h-44 rounded-[2.5rem] overflow-hidden border-4 ${isDark ? 'border-white/10 shadow-2xl' : 'border-white shadow-xl'} flex items-center justify-center transition-transform group-hover:scale-105 duration-300`}>
              {formData.profileImage ? (
                <img src={formData.profileImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full ${isDark ? 'bg-white/5' : 'bg-slate-200'} flex items-center justify-center`}>
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </div>
              )}
            </div>
            <button 
              type="button" 
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-red-600 text-white p-3 rounded-2xl shadow-xl hover:bg-red-700 transition-all active:scale-90"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4z" /><path fillRule="evenodd" d="M10 14a3 3 0 100-6 3 3 0 000 6zm-7 0a3 3 0 110-6 3 3 0 010 6z" clipRule="evenodd" /></svg>
            </button>
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
          </div>

          <div className="flex-1 space-y-6 w-full">
            <div>
              <label className={`block text-[10px] font-black uppercase tracking-[0.3em] ${labelText} mb-3`}>Legal Full Name</label>
              <input 
                type="text" 
                className={`w-full px-6 py-5 rounded-[1.5rem] border-2 ${inputBase} focus:border-red-600 outline-none transition-all font-bold text-lg ${errors.fullName ? 'border-red-600 error-target' : ''}`}
                placeholder="Required for Identification"
                value={formData.fullName}
                onChange={e => setFormData({...formData, fullName: e.target.value})}
              />
              {errors.fullName && <p className="text-red-500 text-[10px] font-black uppercase mt-2 tracking-widest">{errors.fullName}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div>
                 <label className={`block text-[10px] font-black uppercase tracking-[0.3em] ${labelText} mb-3`}>Sex at Birth</label>
                 <select 
                   value={formData.gender} 
                   onChange={e => setFormData({...formData, gender: e.target.value})}
                   className={`w-full px-6 py-4 rounded-[1.2rem] border-2 ${inputBase} focus:border-red-600 font-bold`}
                 >
                   <option value="">Select</option>
                   <option value="Male">Male</option>
                   <option value="Female">Female</option>
                   <option value="Other">Other</option>
                 </select>
               </div>
               <div>
                 <label className={`block text-[10px] font-black uppercase tracking-[0.3em] ${labelText} mb-3`}>Age</label>
                 <input 
                    type="number" 
                    className={`w-full px-6 py-4 rounded-[1.2rem] border-2 ${inputBase} focus:border-red-600 font-bold`}
                    value={formData.age || ''}
                    onChange={e => setFormData({...formData, age: parseInt(e.target.value) || undefined})}
                 />
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Biometric Analytics Segment */}
      <div className={`glass p-8 md:p-12 rounded-[3rem] ${sectionBg}`}>
        <div className="flex items-center gap-3 mb-10">
           <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
           </div>
           <h3 className={`text-2xl font-black ${headingText} uppercase tracking-tighter`}>Biometric Vitals</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
           <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className={`block text-[10px] font-black uppercase tracking-[0.3em] ${labelText} mb-3`}>Height (cm)</label>
                <input type="number" className={`w-full px-6 py-4 rounded-[1.2rem] border-2 ${inputBase} focus:border-blue-600 font-bold`} value={formData.height || ''} onChange={e => setFormData({...formData, height: parseFloat(e.target.value) || undefined})} />
              </div>
              <div>
                <label className={`block text-[10px] font-black uppercase tracking-[0.3em] ${labelText} mb-3`}>Weight (kg)</label>
                <input type="number" className={`w-full px-6 py-4 rounded-[1.2rem] border-2 ${inputBase} focus:border-blue-600 font-bold`} value={formData.weight || ''} onChange={e => setFormData({...formData, weight: parseFloat(e.target.value) || undefined})} />
              </div>
              <div className="sm:col-span-2">
                <label className={`block text-[10px] font-black uppercase tracking-[0.3em] ${labelText} mb-3`}>Blood Group *</label>
                <select 
                  className={`w-full px-6 py-4 rounded-[1.2rem] border-2 ${inputBase} focus:border-red-600 font-black text-xl text-center tracking-[0.2em] ${errors.bloodGroup ? 'border-red-600 error-target' : ''}`}
                  value={formData.bloodGroup} 
                  onChange={e => setFormData({...formData, bloodGroup: e.target.value})}
                >
                  <option value="">SELECT GROUP</option>
                  {Object.values(BloodGroups).map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                {errors.bloodGroup && <p className="text-red-500 text-[10px] font-black uppercase mt-2 tracking-widest text-center">{errors.bloodGroup}</p>}
              </div>
           </div>

           <div className={`${isDark ? 'bg-black/40' : 'bg-slate-200'} p-8 rounded-[2.5rem] border-2 border-white/5 text-center flex flex-col items-center justify-center h-full relative overflow-hidden group`}>
              <div className={`absolute top-0 inset-x-0 h-1.5 ${bmiCat.color} opacity-50`}></div>
              <span className={`text-[10px] font-black uppercase tracking-[0.4em] ${labelText} mb-2`}>Analyzed BMI</span>
              <span className={`text-5xl font-black ${headingText} tracking-tighter mb-2`}>{formData.bmi || '--'}</span>
              <span className={`text-[11px] font-black uppercase tracking-widest ${bmiCat.text}`}>{bmiCat.label}</span>
              <div className="mt-4 flex gap-1 items-center">
                 {[1,2,3,4,5].map(i => (
                   <div key={i} className={`h-1 w-4 rounded-full ${i <= (formData.bmi ? Math.min(Math.floor(formData.bmi/7), 5) : 0) ? bmiCat.color : 'bg-slate-400/20'}`}></div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      {/* 3. Medical Profile Segment */}
      <div className={`glass p-8 md:p-12 rounded-[3rem] ${sectionBg}`}>
        <div className="flex items-center gap-3 mb-10">
           <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.618.309a6 6 0 01-3.86.517l-2.388-.477a2 2 0 00-1.022.547l-1.168 1.168a2 2 0 001.414 3.414h15a2 2 0 001.414-3.414l-1.168-1.168z" /></svg>
           </div>
           <h3 className={`text-2xl font-black ${headingText} uppercase tracking-tighter`}>Clinical History</h3>
        </div>

        <div className="space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div>
                <label className={`block text-[10px] font-black uppercase tracking-[0.3em] ${labelText} mb-3`}>Known Allergies (Drugs/Food)</label>
                <textarea 
                  className={`w-full px-6 py-4 rounded-[1.2rem] border-2 ${inputBase} focus:border-emerald-600 font-bold h-32 resize-none`} 
                  placeholder="e.g. Penicillin, Peanuts"
                  value={formData.allergies} 
                  onChange={e => setFormData({...formData, allergies: e.target.value})}
                />
             </div>
             <div>
                <label className={`block text-[10px] font-black uppercase tracking-[0.3em] ${labelText} mb-3`}>Chronic Conditions</label>
                <textarea 
                  className={`w-full px-6 py-4 rounded-[1.2rem] border-2 ${inputBase} focus:border-emerald-600 font-bold h-32 resize-none`} 
                  placeholder="e.g. Diabetes, Hypertension"
                  value={formData.chronicDiseases} 
                  onChange={e => setFormData({...formData, chronicDiseases: e.target.value})}
                />
             </div>
           </div>

           {/* Addiction Alert Zone */}
           <div className={`p-10 rounded-[2.5rem] border-2 transition-all ${isDark ? 'bg-black/20 border-white/5' : 'bg-slate-100 border-slate-300'}`}>
              <div className="flex flex-wrap items-center justify-between mb-10 gap-4">
                 <div className="flex items-center gap-4">
                    <span className="text-3xl">🫁</span>
                    <h4 className={`text-xl font-black ${headingText} uppercase tracking-tight`}>Lifestyle & Usage Protocol</h4>
                 </div>
                 {(formData.drugUse === 'Yes' || formData.alcoholUse === 'Yes') && (
                   <span className="px-4 py-2 bg-red-600 text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-full animate-pulse shadow-lg shadow-red-600/30">
                     Active Usage Warning
                   </span>
                 )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <ToggleGroup label="Alcohol" value={formData.alcoholUse} options={['Yes', 'No', 'Former']} onChange={(v: UsageStatus) => setFormData({...formData, alcoholUse: v})} criticalIf="Yes" />
                <ToggleGroup label="Drugs" value={formData.drugUse} options={['Yes', 'No', 'Former']} onChange={(v: UsageStatus) => setFormData({...formData, drugUse: v})} criticalIf="Yes" />
                <ToggleGroup label="Tobacco" value={formData.smokingTobacco} options={['Yes', 'No', 'Former']} onChange={(v: UsageStatus) => setFormData({...formData, smokingTobacco: v})} criticalIf="Yes" />
                <ToggleGroup label="Painkillers" value={formData.painkillerDependence} options={['Yes', 'No']} onChange={(v: 'Yes' | 'No') => setFormData({...formData, painkillerDependence: v})} criticalIf="Yes" />
              </div>
           </div>
        </div>
      </div>

      {/* 4. Emergency Protocol Segment */}
      <div className={`glass p-8 md:p-12 rounded-[3rem] ${sectionBg}`}>
        <div className="flex items-center gap-3 mb-10">
           <div className="w-10 h-10 bg-rose-600 rounded-xl flex items-center justify-center text-white shadow-lg">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
           </div>
           <h3 className={`text-2xl font-black ${headingText} uppercase tracking-tighter`}>Rescue Protocol</h3>
        </div>

        <div className="space-y-8">
           <div>
              <label className={`block text-[10px] font-black uppercase tracking-[0.3em] ${labelText} mb-3`}>Next of Kin / Primary Emergency Contact *</label>
              <input 
                 type="tel" 
                 className={`w-full px-6 py-6 rounded-[1.5rem] border-2 ${inputBase} focus:border-rose-600 font-black text-2xl tracking-widest text-center ${errors.emergencyContact ? 'border-red-600 error-target' : ''}`}
                 placeholder="+1 (555) 000-0000"
                 value={formData.emergencyContact} 
                 onChange={e => setFormData({...formData, emergencyContact: e.target.value})}
              />
              {errors.emergencyContact && <p className="text-red-500 text-[10px] font-black uppercase mt-2 tracking-widest text-center">{errors.emergencyContact}</p>}
           </div>

           <div className={`p-8 rounded-[2rem] border-2 ${isDark ? 'bg-red-600/5 border-red-600/10' : 'bg-red-50 border-red-200'} flex items-start gap-4`}>
              <span className="text-2xl">🆘</span>
              <p className={`text-sm ${isDark ? 'text-white/60' : 'text-slate-600'} font-medium leading-relaxed italic`}>
                By saving this data, you confirm that first responders may access this information via the BioSync QR during a medical emergency for life-saving interventions.
              </p>
           </div>
        </div>
      </div>

      <div className="pt-10 flex flex-col md:flex-row gap-6">
         <button 
           type="submit" 
           className="flex-[2] py-8 bg-red-600 text-white font-black text-2xl uppercase tracking-tighter rounded-[2.5rem] shadow-2xl shadow-red-600/20 hover:bg-red-700 hover:scale-[1.02] active:scale-95 transition-all"
         >
           Initialize BioSync Identity
         </button>
         {onCancel && (
           <button 
              type="button" 
              onClick={onCancel}
              className={`flex-1 py-8 rounded-[2.5rem] font-black text-lg uppercase tracking-widest border-2 ${isDark ? 'border-white/10 text-white/40 hover:text-white' : 'border-slate-300 text-slate-400 hover:text-slate-600'} transition-all`}
           >
              Cancel
           </button>
         )}
      </div>
    </form>
  );
};