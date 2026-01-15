
import React, { useState, useEffect } from 'react';
import { Building, Stethoscope, UserPlus, Trash2, CalendarCheck, AlertCircle, Loader2, CalendarPlus, Check, Copy, RefreshCw } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { DB_Dentist } from '../../types';
import { sendEmail } from '../../lib/brevo';

interface SettingsPanelProps {
  dentists: DB_Dentist[];
  refreshDentists: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ dentists, refreshDentists }) => {
    const [subTab, setSubTab] = useState<'general' | 'doctors' | 'schedule'>('general');
    const [isGenerating, setIsGenerating] = useState(false);
    const [isClearing, setIsClearing] = useState(false);
    const [isCreatingDoctor, setIsCreatingDoctor] = useState(false);
    const [registrationLink, setRegistrationLink] = useState<string | null>(null);
    
    // Doctor Add State
    const [newDoctor, setNewDoctor] = useState({ 
        name: '', 
        specialization: '', 
        phone: '', 
        email: '',
        employment_type: 'regular' as const,
        available_days: [1, 2, 3, 4, 5, 6] // Default Mon-Sat
    });
    
    // Slot Gen State
    const [slotConfig, setSlotConfig] = useState({
        dentistId: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        startTime: '10:00',
        endTime: '19:00',
        duration: 60,
        weekdays: [1, 2, 3, 4, 5, 6]
    });

    const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    useEffect(() => {
        if (!slotConfig.dentistId) return;
        const doctor = dentists.find(d => d.id === slotConfig.dentistId);
        if (doctor) {
            if (doctor.available_days && doctor.available_days.length > 0) {
                setSlotConfig(prev => ({ ...prev, weekdays: doctor.available_days! }));
            } else if (doctor.employment_type === 'visiting') {
                setSlotConfig(prev => ({ ...prev, weekdays: [1, 5] }));
            } else if (doctor.employment_type === 'regular') {
                setSlotConfig(prev => ({ ...prev, weekdays: [1, 2, 3, 4, 5, 6] }));
            } else {
                setSlotConfig(prev => ({ ...prev, weekdays: [] }));
            }
        }
    }, [slotConfig.dentistId, dentists]);

    const handleAddDoctor = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsCreatingDoctor(true);
        try {
            const { data: doctorData, error: profileError } = await supabase.from('dentists').insert([{
              name: newDoctor.name,
              specialization: newDoctor.specialization,
              email: newDoctor.email,
              phone: newDoctor.phone,
              employment_type: newDoctor.employment_type,
              available_days: newDoctor.available_days
            }]).select().single();
            
            if (profileError) throw profileError;
            
            if (doctorData) {
                const startDate = new Date();
                const endDate = new Date();
                endDate.setDate(startDate.getDate() + 30);

                await supabase.rpc('generate_slots', {
                    p_dentist_id: doctorData.id,
                    p_start_date: startDate.toISOString().split('T')[0],
                    p_end_date: endDate.toISOString().split('T')[0],
                    p_start_time: '10:00',
                    p_end_time: '19:00',
                    p_duration_minutes: 60,
                    p_weekdays: newDoctor.available_days
                });
            }

            const link = `${window.location.origin}/#/register?type=staff&email=${encodeURIComponent(newDoctor.email)}&name=${encodeURIComponent(newDoctor.name)}`;
            setRegistrationLink(link);
            
            // Send Invitation Email
            await sendEmail(
                [{ email: newDoctor.email, name: newDoctor.name }],
                'Staff Portal Invitation - Smile n Shine',
                `
                <h2>Welcome to Smile 'n' Shine</h2>
                <p>Dear ${newDoctor.name},</p>
                <p>You have been added to our staff directory as a <strong>${newDoctor.specialization}</strong>.</p>
                <p>Please click the link below to activate your account and set your password:</p>
                <p><a href="${link}">${link}</a></p>
                <br/>
                <p>Best Regards,<br/>Admin Team</p>
                `
            );

            setNewDoctor({ name: '', specialization: '', phone: '', email: '', employment_type: 'regular', available_days: [1,2,3,4,5,6] });
            refreshDentists();
        } catch (err: any) {
            alert('Error adding doctor: ' + err.message);
        } finally {
            setIsCreatingDoctor(false);
        }
    };

    const handleDeleteDoctor = async (id: string) => {
        if (!confirm('Remove this specialist from the directory?')) return;
        try {
            const { error } = await supabase.from('dentists').delete().eq('id', id);
            if (error) throw error;
            refreshDentists();
        } catch (err: any) {
             alert('Error: ' + err.message);
        }
    };

    const toggleWeekday = (dayIndex: number, isAddingDoctor: boolean = false) => {
        if (isAddingDoctor) {
            setNewDoctor(prev => {
                if (prev.available_days.includes(dayIndex)) {
                    return { ...prev, available_days: prev.available_days.filter(d => d !== dayIndex) };
                } else {
                    return { ...prev, available_days: [...prev.available_days, dayIndex].sort() };
                }
            });
        } else {
            setSlotConfig(prev => {
                if (prev.weekdays.includes(dayIndex)) {
                    return { ...prev, weekdays: prev.weekdays.filter(d => d !== dayIndex) };
                } else {
                    return { ...prev, weekdays: [...prev.weekdays, dayIndex].sort() };
                }
            });
        }
    };

    const handleGenerateSlots = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!slotConfig.dentistId) {
            alert('Please select a doctor');
            return;
        }
        if (slotConfig.weekdays.length === 0) {
            alert('Please select at least one day of the week.');
            return;
        }

        setIsGenerating(true);
        try {
            const { error } = await supabase.rpc('generate_slots', {
                p_dentist_id: slotConfig.dentistId,
                p_start_date: slotConfig.startDate,
                p_end_date: slotConfig.endDate,
                p_start_time: slotConfig.startTime,
                p_end_time: slotConfig.endTime,
                p_duration_minutes: Number(slotConfig.duration),
                p_weekdays: slotConfig.weekdays
            });
            if (error) throw error;
            alert('Slots generated successfully based on the active schedule!');
        } catch (err: any) {
            alert('Failed: ' + err.message);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleClearSlots = async () => {
        if (!confirm("⚠️ This will delete ALL unbooked slots from the database. This allows the system to regenerate slots with the new 60-minute duration when you try to book. Are you sure?")) return;
        
        setIsClearing(true);
        try {
            const { error } = await supabase.from('availability_slots').delete().eq('is_booked', false);
            if (error) throw error;
            alert("All unbooked slots cleared. New 1-hour slots will be generated automatically when you try to book.");
        } catch (err: any) {
            alert('Error: ' + err.message);
        } finally {
            setIsClearing(false);
        }
    };

    const copyToClipboard = () => {
      if (registrationLink) {
        navigator.clipboard.writeText(registrationLink);
        alert('Registration link copied!');
      }
    };

    const getEmpTypeBadge = (type?: string) => {
        switch(type) {
            case 'visiting': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'guest': return 'bg-purple-100 text-purple-700 border-purple-200';
            default: return 'bg-slate-100 text-slate-600 border-slate-200';
        }
    };

    return (
    <div className="max-w-5xl mx-auto w-full">
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Platform Management</h1>
                <p className="text-slate-500 text-sm">Centralized control for Admins.</p>
            </div>
            
            <div className="bg-slate-100 p-1 rounded-2xl inline-flex w-full md:w-auto">
                <button onClick={() => setSubTab('general')} className={`flex-1 md:flex-none px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${subTab === 'general' ? 'bg-white text-brand-700 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}>
                    Profile
                </button>
                <button onClick={() => setSubTab('doctors')} className={`flex-1 md:flex-none px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${subTab === 'doctors' ? 'bg-white text-brand-700 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}>
                    Staff
                </button>
                 <button onClick={() => setSubTab('schedule')} className={`flex-1 md:flex-none px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${subTab === 'schedule' ? 'bg-white text-brand-700 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}>
                    Slots
                </button>
            </div>
        </div>

        {subTab === 'general' && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-100">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-brand-50 rounded-2xl text-brand-600 shadow-sm"><Building size={24} /></div>
                        <h3 className="text-xl font-bold text-slate-900">Global Settings</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Clinic Name</label>
                            <input type="text" defaultValue="Smile 'n' Shine Dental Care Centre" className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-medium" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Primary Contact</label>
                            <input type="email" defaultValue="admin@mysmilenshine.com" className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-medium" />
                        </div>
                    </div>
                </div>
            </div>
        )}

        {subTab === 'doctors' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-3">
                             <Stethoscope size={20} className="text-brand-600" /> Authorized Staff
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                                <tr>
                                    <th className="px-6 py-4">Specialist</th>
                                    <th className="px-6 py-4">Role Type</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {dentists.map(doc => (
                                    <tr key={doc.id} className="hover:bg-brand-50/30">
                                        <td className="px-6 py-4">
                                            <span className="font-bold text-slate-900 block">{doc.name}</span>
                                            <span className="text-xs text-slate-500">{doc.specialization}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border ${getEmpTypeBadge(doc.employment_type)}`}>
                                                {doc.employment_type || 'regular'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button onClick={() => handleDeleteDoctor(doc.id)} className="text-slate-400 hover:text-red-500 p-2.5 hover:bg-red-50 rounded-xl transition-all">
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm h-fit">
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                         <h3 className="text-lg font-bold text-slate-900 flex items-center gap-3">
                             <UserPlus size={20} className="text-brand-600" /> Add Doctor
                        </h3>
                    </div>
                    
                    {registrationLink ? (
                      <div className="p-6 bg-emerald-50 m-4 rounded-xl border border-emerald-100 text-center animate-fade-in-up">
                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-3">
                          <Check size={24} />
                        </div>
                        <h4 className="font-bold text-emerald-900 mb-2">Profile Ready!</h4>
                        <div className="text-xs text-emerald-800 mb-4 bg-white/50 p-2 rounded-lg">
                            Invitation email sent to {newDoctor.email}
                        </div>
                        <p className="text-sm text-emerald-800 mb-4">
                          Share this link with the doctor to complete registration.
                        </p>
                        <div className="flex gap-2">
                          <input readOnly value={registrationLink} className="flex-1 text-xs bg-white p-2 rounded border border-emerald-200" />
                          <button onClick={copyToClipboard} className="p-2 bg-emerald-600 text-white rounded hover:bg-emerald-700">
                            <Copy size={16} />
                          </button>
                        </div>
                        <button 
                          onClick={() => setRegistrationLink(null)} 
                          className="mt-4 text-xs font-bold text-emerald-700 hover:underline"
                        >
                          Add Another
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleAddDoctor} className="p-6 space-y-4">
                          <div>
                              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Name</label>
                              <input required value={newDoctor.name} onChange={e => setNewDoctor({...newDoctor, name: e.target.value})} type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none text-sm" placeholder="Dr. Full Name" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Email (Login ID)</label>
                              <input required value={newDoctor.email} onChange={e => setNewDoctor({...newDoctor, email: e.target.value})} type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none text-sm" placeholder="doctor@mysmilenshine.com" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Specialization</label>
                              <input required value={newDoctor.specialization} onChange={e => setNewDoctor({...newDoctor, specialization: e.target.value})} type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none text-sm" placeholder="Endodontist" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Employment Type</label>
                              <select 
                                required 
                                value={newDoctor.employment_type} 
                                onChange={e => setNewDoctor({...newDoctor, employment_type: e.target.value as any})} 
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none text-sm bg-white"
                              >
                                  <option value="regular">Regular (Mon-Sat)</option>
                                  <option value="visiting">Visiting (Specific Days)</option>
                                  <option value="guest">Guest (Ad-hoc)</option>
                              </select>
                          </div>
                          
                          <div>
                              <label className="block text-xs font-bold text-slate-400 uppercase mb-3">Working Days</label>
                              <div className="flex flex-wrap gap-2">
                                  {dayLabels.map((day, idx) => (
                                      <button
                                          key={idx}
                                          type="button"
                                          onClick={() => toggleWeekday(idx, true)}
                                          className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                                              newDoctor.available_days.includes(idx)
                                                  ? 'bg-slate-800 text-white shadow-md'
                                                  : 'bg-white border border-slate-200 text-slate-400 hover:border-slate-300'
                                          }`}
                                      >
                                          {day}
                                      </button>
                                  ))}
                              </div>
                          </div>

                          <button 
                            type="submit" 
                            disabled={isCreatingDoctor}
                            className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-slate-800 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                          >
                              {isCreatingDoctor ? <Loader2 className="animate-spin" size={18} /> : 'Create Profile & Get Link'}
                          </button>
                      </form>
                    )}
                </div>
            </div>
        )}

        {subTab === 'schedule' && (
             <div className="bg-white rounded-3xl border border-slate-200 shadow-sm">
                <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-brand-50 rounded-2xl text-brand-600 shadow-sm"><CalendarCheck size={24} /></div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900">Batch Slot Generator</h3>
                                <p className="text-xs text-slate-500">Automatically generate open slots for doctors.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleClearSlots}
                            disabled={isClearing}
                            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors text-xs font-bold border border-red-100"
                        >
                            {isClearing ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
                            Clear Unbooked Slots
                        </button>
                    </div>
                    
                    <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-3">
                        <AlertCircle className="text-blue-600 shrink-0 mt-0.5" size={18} />
                        <p className="text-sm text-blue-800">
                            <strong>Note:</strong> Slots are 60 minutes by default. If you see old 30-minute slots, click "Clear Unbooked Slots" above to reset the schedule, then use the booking form to auto-generate new ones or generate them here.
                        </p>
                    </div>

                    <form onSubmit={handleGenerateSlots} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Select Doctor</label>
                            <select 
                                required
                                value={slotConfig.dentistId}
                                onChange={e => setSlotConfig({...slotConfig, dentistId: e.target.value})}
                                className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none font-medium"
                            >
                                <option value="">Choose a specialist...</option>
                                {dentists.map(d => (
                                    <option key={d.id} value={d.id}>
                                        {d.name} ({d.employment_type || 'regular'})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {slotConfig.dentistId && (
                            <div className="col-span-1 md:col-span-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                                <label className="block text-xs font-bold text-slate-400 uppercase mb-3">Active Days (Auto-filled from profile)</label>
                                <div className="flex flex-wrap gap-2">
                                    {dayLabels.map((day, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => toggleWeekday(idx, false)}
                                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                                                slotConfig.weekdays.includes(idx)
                                                    ? 'bg-brand-600 text-white shadow-md'
                                                    : 'bg-white border border-slate-200 text-slate-400 hover:border-brand-300'
                                            }`}
                                        >
                                            {day}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Start Date</label>
                            <input required type="date" value={slotConfig.startDate} onChange={e => setSlotConfig({...slotConfig, startDate: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">End Date</label>
                            <input required type="date" value={slotConfig.endDate} onChange={e => setSlotConfig({...slotConfig, endDate: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none" />
                        </div>
                        
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Daily Start Time</label>
                            <input required type="time" value={slotConfig.startTime} onChange={e => setSlotConfig({...slotConfig, startTime: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Daily End Time</label>
                            <input required type="time" value={slotConfig.endTime} onChange={e => setSlotConfig({...slotConfig, endTime: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none" />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Slot Duration (Minutes)</label>
                            <select 
                                value={slotConfig.duration} 
                                onChange={e => setSlotConfig({...slotConfig, duration: Number(e.target.value)})}
                                className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none bg-white font-medium"
                            >
                                <option value="30">30 Minutes</option>
                                <option value="45">45 Minutes</option>
                                <option value="60">60 Minutes (Standard)</option>
                                <option value="90">90 Minutes</option>
                            </select>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isGenerating}
                            className="col-span-1 md:col-span-2 w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 mt-4 shadow-lg active:scale-95"
                        >
                            {isGenerating ? <Loader2 className="animate-spin" size={20} /> : <CalendarPlus size={20} />}
                            {isGenerating ? 'Processing...' : 'Generate Open Slots'}
                        </button>
                    </form>
                </div>
             </div>
        )}
    </div>
    );
};
