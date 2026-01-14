import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings, 
  LogOut, 
  Plus, 
  Search, 
  Bell, 
  ChevronRight,
  MoreVertical,
  CheckCircle,
  Clock,
  XCircle,
  Save,
  Mail,
  Smartphone,
  Shield,
  Building,
  Loader2,
  CalendarDays,
  UserPlus,
  Trash2,
  Stethoscope,
  CalendarCheck,
  CalendarPlus
} from 'lucide-react';
import { supabase } from '../lib/supabase';

// --- Types based on new Schema ---

interface DB_Dentist {
  id: string;
  name: string;
  specialization: string;
  phone?: string;
  email?: string;
}

interface DB_Slot {
  id: string;
  dentist_id: string;
  slot_date: string;
  start_time: string;
  end_time: string;
  is_booked: boolean;
}

interface DB_Patient {
  id: string;
  name: string;
  phone: string;
  email: string;
  created_at: string;
}

interface DB_Appointment_Joined {
  id: string;
  status: 'booked' | 'confirmed' | 'completed' | 'cancelled';
  reason: string; // We will use this for Treatment type
  dentists: { name: string } | null;
  patients: { name: string; phone: string } | null;
  availability_slots: { slot_date: string; start_time: string } | null;
}

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notificationState, setNotificationState] = useState({ email: true, sms: false, updates: true });

  // Data State
  const [appointments, setAppointments] = useState<DB_Appointment_Joined[]>([]);
  const [patients, setPatients] = useState<DB_Patient[]>([]);
  const [dentists, setDentists] = useState<DB_Dentist[]>([]);
  
  // Booking Form State
  const [availableSlots, setAvailableSlots] = useState<DB_Slot[]>([]);
  const [isSlotsLoading, setIsSlotsLoading] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    patientName: '',
    patientPhone: '',
    patientEmail: '',
    dentistId: '',
    slotId: '',
    reason: 'General Consultation', // Default treatment
    date: new Date().toISOString().split('T')[0] // For filtering slots
  });

  // --- Initial Data Fetching ---
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    await Promise.all([fetchAppointments(), fetchPatients(), fetchDentists()]);
    setIsLoading(false);
  };

  const fetchAppointments = async () => {
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        id,
        status,
        reason,
        dentists (name),
        patients (name, phone),
        availability_slots (slot_date, start_time)
      `)
      .order('created_at', { ascending: false });

    if (error) console.error('Error fetching appointments:', error);
    else setAppointments(data as any);
  };

  const fetchPatients = async () => {
    const { data, error } = await supabase
      .from('patients')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error('Error fetching patients:', error);
    else setPatients(data || []);
  };

  const fetchDentists = async () => {
    const { data, error } = await supabase
      .from('dentists')
      .select('*');

    if (error) console.error('Error fetching dentists:', error);
    else setDentists(data || []);
  };

  // --- Slot Fetching Logic ---
  useEffect(() => {
    if (bookingForm.dentistId && bookingForm.date) {
      fetchSlots(bookingForm.dentistId, bookingForm.date);
    } else {
      setAvailableSlots([]);
    }
  }, [bookingForm.dentistId, bookingForm.date]);

  const fetchSlots = async (dentistId: string, date: string) => {
    setIsSlotsLoading(true);
    const { data, error } = await supabase
      .from('availability_slots')
      .select('*')
      .eq('dentist_id', dentistId)
      .eq('slot_date', date)
      .eq('is_booked', false)
      .order('start_time', { ascending: true });

    if (error) console.error('Error fetching slots:', error);
    else setAvailableSlots(data || []);
    setIsSlotsLoading(false);
  };

  // --- Form Handlers ---

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({ ...prev, [name]: value }));
  };

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.slotId) {
      alert("Please select a time slot.");
      return;
    }

    try {
      // 1. Create Patient Record
      // Note: In a real app, you might search for existing patient by phone first. 
      // Based on schema simple insert:
      const { data: patientData, error: patientError } = await supabase
        .from('patients')
        .insert([{
          name: bookingForm.patientName,
          phone: bookingForm.patientPhone,
          email: bookingForm.patientEmail
        }])
        .select()
        .single();

      if (patientError) throw patientError;
      if (!patientData) throw new Error("Failed to create patient");

      // 2. Call RPC to Book (Atomic Transaction)
      const { data: appointmentId, error: bookingError } = await supabase.rpc('book_appointment', {
        p_dentist_id: bookingForm.dentistId,
        p_patient_id: patientData.id,
        p_slot_id: bookingForm.slotId,
        p_reason: bookingForm.reason
      });

      if (bookingError) throw bookingError;

      // Success
      alert("Appointment booked successfully!");
      setIsModalOpen(false);
      setBookingForm({
        patientName: '',
        patientPhone: '',
        patientEmail: '',
        dentistId: '',
        slotId: '',
        reason: 'General Consultation',
        date: new Date().toISOString().split('T')[0]
      });
      
      // Refresh Data
      fetchDashboardData();

    } catch (err: any) {
      console.error("Booking failed:", err);
      alert(`Booking failed: ${err.message}`);
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'confirmed': return 'bg-emerald-100 text-emerald-700';
      case 'booked': return 'bg-amber-100 text-amber-700';
      case 'completed': return 'bg-slate-100 text-slate-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  // --- Sub-Components ---

  const StatsCards = () => {
    const today = new Date().toISOString().split('T')[0];
    // Filter appointments where slot_date is today
    const todayCount = appointments.filter(a => a.availability_slots?.slot_date === today).length;
    const pendingCount = appointments.filter(a => a.status === 'booked').length;
    const totalPatients = patients.length;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <CheckCircle size={24} />
                </div>
                <div>
                    <p className="text-slate-500 text-sm font-medium">Appointments Today</p>
                    <h4 className="text-2xl font-bold text-slate-900">{todayCount}</h4>
                </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <Users size={24} />
                </div>
                <div>
                    <p className="text-slate-500 text-sm font-medium">Total Patients</p>
                    <h4 className="text-2xl font-bold text-slate-900">{totalPatients}</h4>
                </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                    <Clock size={24} />
                </div>
                <div>
                    <p className="text-slate-500 text-sm font-medium">New Requests</p>
                    <h4 className="text-2xl font-bold text-slate-900">{pendingCount}</h4>
                </div>
            </div>
        </div>
    );
  };

  const AppointmentsTable = ({ limit }: { limit?: number }) => {
    const filtered = appointments.filter(app => 
        (app.patients?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
        (app.dentists?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
    const displayData = limit ? filtered.slice(0, limit) : filtered;

    if (isLoading) {
        return (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 flex flex-col items-center justify-center text-slate-400">
                <Loader2 size={32} className="animate-spin mb-4 text-brand-600" />
                <p>Loading secure data...</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-lg text-slate-900">{limit ? 'Recent Appointments' : 'All Appointments'}</h3>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors shadow-sm"
                >
                    <Plus size={18} /> New Appointment
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                            <th className="px-6 py-4">Patient</th>
                            <th className="px-6 py-4">Doctor</th>
                            <th className="px-6 py-4">Date & Slot</th>
                            <th className="px-6 py-4">Treatment</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {displayData.length > 0 ? displayData.map((app) => (
                            <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <span className="font-semibold text-slate-900 block">{app.patients?.name || 'Unknown'}</span>
                                    <span className="text-xs text-slate-500">{app.patients?.phone}</span>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">{app.dentists?.name}</td>
                                <td className="px-6 py-4 text-sm text-slate-600">
                                    <div className="flex flex-col">
                                        <span className="font-medium">{app.availability_slots?.slot_date}</span>
                                        <span className="text-xs text-slate-400">{app.availability_slots?.start_time}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">{app.reason}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(app.status)}`}>
                                        {app.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100">
                                        <MoreVertical size={18} />
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                                    {appointments.length === 0 ? "No appointments found. Use the + button to book one." : "No matches found."}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            {limit && displayData.length > 0 && (
                <div className="p-4 border-t border-slate-100 text-center">
                    <button onClick={() => setActiveTab('appointments')} className="text-brand-600 font-semibold text-sm hover:text-brand-700">View All Appointments</button>
                </div>
            )}
        </div>
    );
  };

  const PatientsView = () => (
     <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[500px]">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-lg text-slate-900">Patient Directory</h3>
            <div className="flex gap-3">
                <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">Export CSV</button>
            </div>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                        <th className="px-6 py-4">Name</th>
                        <th className="px-6 py-4">Phone</th>
                        <th className="px-6 py-4">Email</th>
                        <th className="px-6 py-4">Registered On</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {patients.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/50">
                            <td className="px-6 py-4 font-medium text-slate-900">{p.name}</td>
                            <td className="px-6 py-4 text-slate-600">{p.phone}</td>
                            <td className="px-6 py-4 text-slate-600">{p.email || '-'}</td>
                            <td className="px-6 py-4 text-slate-500 text-sm">{new Date(p.created_at).toLocaleDateString()}</td>
                        </tr>
                    ))}
                    {patients.length === 0 && (
                        <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-500">No patients registered yet.</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    </div>
  );

  const SettingsView = () => {
    const [subTab, setSubTab] = useState<'general' | 'doctors' | 'schedule'>('general');
    const [isGenerating, setIsGenerating] = useState(false);
    
    // Doctor Add State
    const [newDoctor, setNewDoctor] = useState({ name: '', specialization: '', phone: '', email: '' });
    
    // Slot Gen State
    const [slotConfig, setSlotConfig] = useState({
        dentistId: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        startTime: '09:00',
        endTime: '17:00',
        duration: 30
    });

    const handleAddDoctor = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { error } = await supabase.from('dentists').insert([newDoctor]);
            if (error) throw error;
            alert('Doctor added successfully!');
            setNewDoctor({ name: '', specialization: '', phone: '', email: '' });
            fetchDentists(); // Refresh main list
        } catch (err: any) {
            alert('Error adding doctor: ' + err.message);
        }
    };

    const handleDeleteDoctor = async (id: string) => {
        if (!confirm('Are you sure you want to remove this doctor?')) return;
        try {
            const { error } = await supabase.from('dentists').delete().eq('id', id);
            if (error) throw error;
            fetchDentists();
        } catch (err: any) {
             alert('Error removing doctor: ' + err.message);
        }
    };

    const handleGenerateSlots = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!slotConfig.dentistId) {
            alert('Please select a doctor');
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
                p_duration_minutes: Number(slotConfig.duration)
            });
            
            if (error) throw error;
            alert('Slots generated successfully!');
        } catch (err: any) {
            console.error(err);
            alert('Failed to generate slots: ' + err.message);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
    <div className="max-w-5xl mx-auto w-full animate-fade-in-up">
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Platform Settings</h1>
                <p className="text-slate-500">Manage your clinic profile, staff, and booking availability.</p>
            </div>
            
            {/* Sub Tabs */}
            <div className="bg-white p-1 rounded-lg border border-slate-200 inline-flex shadow-sm">
                <button onClick={() => setSubTab('general')} className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${subTab === 'general' ? 'bg-brand-50 text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                    General
                </button>
                <button onClick={() => setSubTab('doctors')} className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${subTab === 'doctors' ? 'bg-brand-50 text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                    Staff
                </button>
                 <button onClick={() => setSubTab('schedule')} className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${subTab === 'schedule' ? 'bg-brand-50 text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                    Scheduling
                </button>
            </div>
        </div>

        {subTab === 'general' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in-up">
                {/* Section 1: Clinic Profile */}
                <div className="p-6 md:p-8 border-b border-slate-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-brand-50 rounded-lg text-brand-600"><Building size={20} /></div>
                        <h3 className="text-lg font-bold text-slate-900">Clinic Profile</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Clinic Name</label>
                            <input type="text" defaultValue="Smile 'n' Shine Dental Care Centre" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Support Email</label>
                            <input type="email" defaultValue="info@mysmilenshine.com" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                            <input type="tel" defaultValue="+91-124-4013186" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none" />
                        </div>
                    </div>
                </div>

                {/* Section 2: Preferences */}
                <div className="p-6 md:p-8 border-b border-slate-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-purple-50 rounded-lg text-purple-600"><Bell size={20} /></div>
                        <h3 className="text-lg font-bold text-slate-900">Notifications</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="flex items-center gap-3">
                                <Mail size={20} className="text-slate-400" />
                                <div>
                                    <p className="font-semibold text-slate-900">Email Notifications</p>
                                    <p className="text-xs text-slate-500">Receive daily summaries and new booking alerts.</p>
                                </div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={notificationState.email} onChange={() => setNotificationState(p => ({...p, email: !p.email}))} className="sr-only peer" />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:bg-brand-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {subTab === 'doctors' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in-up">
                {/* List Doctors */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                             <Stethoscope size={20} className="text-brand-600" /> Current Specialists
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-xs text-slate-500 uppercase font-semibold">
                                <tr>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Specialization</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {dentists.map(doc => (
                                    <tr key={doc.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-4 font-medium text-slate-900">{doc.name}</td>
                                        <td className="px-6 py-4 text-slate-600">{doc.specialization}</td>
                                        <td className="px-6 py-4 text-right">
                                            <button onClick={() => handleDeleteDoctor(doc.id)} className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {dentists.length === 0 && (
                                    <tr><td colSpan={3} className="px-6 py-8 text-center text-slate-400">No doctors found. Add one on the right.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Add Doctor Form */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm h-fit">
                    <div className="p-6 border-b border-slate-100">
                         <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                             <UserPlus size={20} className="text-brand-600" /> Add Doctor
                        </h3>
                    </div>
                    <form onSubmit={handleAddDoctor} className="p-6 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Doctor Name</label>
                            <input 
                                required
                                value={newDoctor.name}
                                onChange={e => setNewDoctor({...newDoctor, name: e.target.value})}
                                type="text" 
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none text-sm" 
                                placeholder="Dr. Name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Specialization</label>
                            <input 
                                required
                                value={newDoctor.specialization}
                                onChange={e => setNewDoctor({...newDoctor, specialization: e.target.value})}
                                type="text" 
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none text-sm" 
                                placeholder="e.g. Orthodontist"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                            <input 
                                value={newDoctor.phone}
                                onChange={e => setNewDoctor({...newDoctor, phone: e.target.value})}
                                type="tel" 
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none text-sm" 
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                            <input 
                                value={newDoctor.email}
                                onChange={e => setNewDoctor({...newDoctor, email: e.target.value})}
                                type="email" 
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none text-sm" 
                            />
                        </div>
                        <button type="submit" className="w-full bg-brand-600 text-white font-semibold py-2 rounded-lg hover:bg-brand-700 transition-colors">
                            Add Doctor
                        </button>
                    </form>
                </div>
            </div>
        )}

        {subTab === 'schedule' && (
             <div className="bg-white rounded-2xl border border-slate-200 shadow-sm animate-fade-in-up">
                <div className="p-6 md:p-8 border-b border-slate-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-brand-50 rounded-lg text-brand-600"><CalendarCheck size={20} /></div>
                        <h3 className="text-lg font-bold text-slate-900">Availability Generator</h3>
                    </div>
                    <p className="text-slate-500 text-sm mb-6 max-w-2xl">
                        Automatically create time slots for a specific doctor over a date range. This helps populate the booking system quickly. 
                        Existing slots will be skipped to prevent duplicates.
                    </p>

                    <form onSubmit={handleGenerateSlots} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Select Doctor</label>
                            <select 
                                required
                                value={slotConfig.dentistId}
                                onChange={e => setSlotConfig({...slotConfig, dentistId: e.target.value})}
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none"
                            >
                                <option value="">-- Choose Specialist --</option>
                                {dentists.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">From Date</label>
                            <input 
                                required
                                type="date" 
                                value={slotConfig.startDate}
                                onChange={e => setSlotConfig({...slotConfig, startDate: e.target.value})}
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none" 
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">To Date</label>
                            <input 
                                required
                                type="date" 
                                value={slotConfig.endDate}
                                onChange={e => setSlotConfig({...slotConfig, endDate: e.target.value})}
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none" 
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Daily Start Time</label>
                            <input 
                                required
                                type="time" 
                                value={slotConfig.startTime}
                                onChange={e => setSlotConfig({...slotConfig, startTime: e.target.value})}
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none" 
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Daily End Time</label>
                            <input 
                                required
                                type="time" 
                                value={slotConfig.endTime}
                                onChange={e => setSlotConfig({...slotConfig, endTime: e.target.value})}
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none" 
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Slot Duration (Minutes)</label>
                            <select 
                                value={slotConfig.duration}
                                onChange={e => setSlotConfig({...slotConfig, duration: Number(e.target.value)})}
                                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none"
                            >
                                <option value={15}>15 Minutes</option>
                                <option value={30}>30 Minutes</option>
                                <option value={45}>45 Minutes</option>
                                <option value={60}>60 Minutes</option>
                            </select>
                        </div>

                        <div className="col-span-1 md:col-span-2 pt-4 border-t border-slate-100 flex justify-end">
                            <button 
                                type="submit" 
                                disabled={isGenerating}
                                className="bg-brand-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20 disabled:opacity-70 flex items-center gap-2"
                            >
                                {isGenerating ? <Loader2 className="animate-spin" size={20} /> : <CalendarPlus size={20} />}
                                {isGenerating ? 'Generating...' : 'Generate Slots'}
                            </button>
                        </div>
                    </form>
                </div>
             </div>
        )}
    </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
        case 'overview':
            return (
                <div className="animate-fade-in-up">
                    <StatsCards />
                    <AppointmentsTable limit={5} />
                </div>
            );
        case 'appointments':
            return <div className="animate-fade-in-up"><AppointmentsTable /></div>;
        case 'patients':
            return <div className="animate-fade-in-up"><PatientsView /></div>;
        case 'settings':
            return <SettingsView />;
        default:
            return <AppointmentsTable />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex-shrink-0 hidden md:flex flex-col">
        <div className="h-20 flex items-center px-6 border-b border-slate-800">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold text-lg mr-3">S</div>
          <span className="font-bold text-white text-lg tracking-tight">Smile Admin</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'overview' ? 'bg-brand-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
            <LayoutDashboard size={20} className="mr-3" /> Overview
          </button>
          <button onClick={() => setActiveTab('appointments')} className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'appointments' ? 'bg-brand-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
            <Calendar size={20} className="mr-3" /> Appointments
          </button>
          <button onClick={() => setActiveTab('patients')} className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'patients' ? 'bg-brand-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
            <Users size={20} className="mr-3" /> Patients
          </button>
          <div className="pt-6 mt-6 border-t border-slate-800">
            <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-brand-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}>
              <Settings size={20} className="mr-3" /> Settings
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
            <Link to="/" className="flex items-center px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">
                <LogOut size={18} className="mr-3" /> Return to Site
            </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden h-screen">
        
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex-shrink-0 flex items-center justify-between px-6 lg:px-8">
            <div className="flex items-center md:hidden">
                 <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold mr-2">S</div>
                 <span className="font-bold text-slate-900">Smile Admin</span>
            </div>

            <div className="hidden md:flex items-center text-slate-500 text-sm">
                <span className="mr-2">Pages</span> <ChevronRight size={14} className="mx-1" /> <span className="font-semibold text-slate-900 capitalize">{activeTab}</span>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative hidden md:block">
                    <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <input 
                        type="text" 
                        placeholder="Search..." 
                        className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-brand-500 focus:bg-white outline-none w-64 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold border border-brand-200">
                    Dr
                </div>
            </div>
        </header>

        {/* Dynamic Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            {renderContent()}
        </main>
      </div>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-900">Book New Appointment</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                        <XCircle size={24} />
                    </button>
                </div>
                <form onSubmit={handleBookAppointment} className="p-6 space-y-4">
                    {/* Step 1: Patient Info */}
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                        <h4 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                             <Users size={16} /> Patient Information
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-xs font-medium text-slate-500 mb-1">Full Name</label>
                                <input 
                                    required
                                    name="patientName"
                                    value={bookingForm.patientName}
                                    onChange={handleInputChange}
                                    type="text" 
                                    className="w-full px-3 py-2 rounded-md border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm" 
                                    placeholder="e.g. Rahul Sharma"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Phone</label>
                                <input 
                                    required
                                    name="patientPhone"
                                    value={bookingForm.patientPhone}
                                    onChange={handleInputChange}
                                    type="tel" 
                                    className="w-full px-3 py-2 rounded-md border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm" 
                                    placeholder="+91..."
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Email (Optional)</label>
                                <input 
                                    name="patientEmail"
                                    value={bookingForm.patientEmail}
                                    onChange={handleInputChange}
                                    type="email" 
                                    className="w-full px-3 py-2 rounded-md border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm" 
                                    placeholder="mail@example.com"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Step 2: Appointment Details */}
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                         <h4 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                             <CalendarDays size={16} /> Appointment Details
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-xs font-medium text-slate-500 mb-1">Select Dentist</label>
                                <select 
                                    required
                                    name="dentistId"
                                    value={bookingForm.dentistId}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 rounded-md border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                                >
                                    <option value="">-- Choose a Specialist --</option>
                                    {dentists.map((doc) => (
                                        <option key={doc.id} value={doc.id}>{doc.name} ({doc.specialization})</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Date</label>
                                <input 
                                    required
                                    name="date"
                                    value={bookingForm.date}
                                    onChange={handleInputChange}
                                    type="date" 
                                    className="w-full px-3 py-2 rounded-md border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm" 
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Available Slot</label>
                                <select 
                                    required
                                    name="slotId"
                                    value={bookingForm.slotId}
                                    onChange={handleInputChange}
                                    disabled={!bookingForm.dentistId || isSlotsLoading}
                                    className="w-full px-3 py-2 rounded-md border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm disabled:bg-slate-100 disabled:text-slate-400"
                                >
                                    <option value="">{isSlotsLoading ? "Loading slots..." : "-- Select Time --"}</option>
                                    {availableSlots.map((slot) => (
                                        <option key={slot.id} value={slot.id}>
                                            {slot.start_time.substring(0, 5)} - {slot.end_time.substring(0, 5)}
                                        </option>
                                    ))}
                                </select>
                                {availableSlots.length === 0 && bookingForm.dentistId && !isSlotsLoading && (
                                    <p className="text-[10px] text-red-500 mt-1">No slots available for this date.</p>
                                )}
                            </div>

                            <div className="col-span-2">
                                <label className="block text-xs font-medium text-slate-500 mb-1">Treatment / Reason</label>
                                <select 
                                    required
                                    name="reason"
                                    value={bookingForm.reason}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 rounded-md border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                                >
                                    <option value="General Consultation">General Consultation</option>
                                    <option value="Root Canal">Root Canal</option>
                                    <option value="Dental Implant">Dental Implant</option>
                                    <option value="Orthodontics">Orthodontics (Braces)</option>
                                    <option value="Scaling">Scaling / Cleaning</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="pt-2 flex gap-3 justify-end">
                        <button 
                            type="button" 
                            onClick={() => setIsModalOpen(false)}
                            className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="px-5 py-2.5 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors shadow-sm"
                        >
                            Confirm Booking
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};