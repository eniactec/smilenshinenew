
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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
  ChevronLeft,
  MoreVertical,
  CheckCircle,
  Clock,
  X,
  Menu,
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
  CalendarPlus,
  ArrowUpRight,
  Phone,
  UserCheck,
  ClipboardList,
  UserCircle,
  MapPin,
  List,
  Calendar as CalendarIcon
} from 'lucide-react';
import { supabase } from '../lib/supabase';

// --- Types ---

interface DB_Dentist {
  id: string;
  name: string;
  specialization: string;
  phone?: string;
  email?: string;
  user_id?: string;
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
  reason: string;
  dentist_id: string;
  dentists: { name: string } | null;
  patients: { name: string; phone: string; email?: string } | null;
  availability_slots: { slot_date: string; start_time: string } | null;
}

type UserRole = 'admin' | 'doctor' | 'patient';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState<UserRole>('patient');
  const [activeTab, setActiveTab] = useState('overview');
  const [appointmentViewMode, setAppointmentViewMode] = useState<'list' | 'calendar'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentCalendarDate, setCurrentCalendarDate] = useState(new Date());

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
    reason: 'General Consultation',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    const role = localStorage.getItem('user_role') as UserRole;
    if (!role) {
      navigate('/login');
      return;
    }
    setUserRole(role);
    fetchDashboardData(role);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_id');
    localStorage.removeItem('guest_mobile');
    localStorage.removeItem('guest_booking_id');
    navigate('/login');
  };

  const fetchDashboardData = async (role: UserRole) => {
    setIsLoading(true);
    if (role === 'admin') {
      await Promise.all([fetchAppointments(), fetchPatients(), fetchDentists()]);
    } else if (role === 'doctor') {
      await Promise.all([fetchAppointments(role), fetchPatients(), fetchDentists()]);
    } else if (role === 'patient') {
      await fetchAppointments(role);
    }
    setIsLoading(false);
  };

  const fetchAppointments = async (role?: UserRole) => {
    let query = supabase
      .from('appointments')
      .select(`
        id,
        status,
        reason,
        dentist_id,
        dentists (name),
        patients (name, phone, email),
        availability_slots (slot_date, start_time)
      `)
      .order('created_at', { ascending: false });

    if (role === 'doctor') {
      const userId = localStorage.getItem('user_id');
      const { data: dentistData } = await supabase.from('dentists').select('id').eq('email', 'staff@mysmilenshine.com').single();
      if (dentistData) query = query.eq('dentist_id', dentistData.id);
    } else if (role === 'patient') {
      const bookingId = localStorage.getItem('guest_booking_id');
      if (bookingId) query = query.eq('id', bookingId);
    }

    const { data, error } = await query;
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

      const { data: appointmentId, error: bookingError } = await supabase.rpc('book_appointment', {
        p_dentist_id: bookingForm.dentistId,
        p_patient_id: patientData.id,
        p_slot_id: bookingForm.slotId,
        p_reason: bookingForm.reason
      });

      if (bookingError) throw bookingError;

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
      fetchDashboardData(userRole);
    } catch (err: any) {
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

  const NavItem = ({ id, label, icon: Icon, roles }: { id: string, label: string, icon: any, roles: UserRole[] }) => {
    if (!roles.includes(userRole)) return null;
    return (
      <button 
        onClick={() => { setActiveTab(id); setIsSidebarOpen(false); }} 
        className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all ${
          activeTab === id ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/40' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
        }`}
      >
        <Icon size={20} className="mr-3" /> {label}
      </button>
    );
  };

  const StatsCards = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayCount = appointments.filter(a => a.availability_slots?.slot_date === today).length;
    const pendingCount = appointments.filter(a => a.status === 'booked').length;
    const totalPatients = patients.length;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-emerald-200 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                      <CheckCircle size={24} />
                  </div>
                  <div>
                      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Scheduled Today</p>
                      <h4 className="text-2xl font-bold text-slate-900">{todayCount}</h4>
                  </div>
                </div>
                <ArrowUpRight className="text-slate-300 group-hover:text-emerald-500 transition-colors" size={20} />
            </div>
            {userRole === 'admin' && (
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-brand-200 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Total Patients</p>
                        <h4 className="text-2xl font-bold text-slate-900">{totalPatients}</h4>
                    </div>
                  </div>
                  <ArrowUpRight className="text-slate-300 group-hover:text-brand-500 transition-colors" size={20} />
              </div>
            )}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-amber-200 transition-all sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                      <Clock size={24} />
                  </div>
                  <div>
                      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Pending Tasks</p>
                      <h4 className="text-2xl font-bold text-slate-900">{pendingCount}</h4>
                  </div>
                </div>
                <ArrowUpRight className="text-slate-300 group-hover:text-amber-500 transition-colors" size={20} />
            </div>
        </div>
    );
  };

  const CalendarView = () => {
    const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();
    
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    const totalDays = daysInMonth(year, month);
    const startDay = firstDayOfMonth(year, month);
    
    const days = [];
    for (let i = 0; i < startDay; i++) days.push(null);
    for (let i = 1; i <= totalDays; i++) days.push(i);

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const changeMonth = (offset: number) => {
      const nextDate = new Date(currentCalendarDate);
      nextDate.setMonth(nextDate.getMonth() + offset);
      setCurrentCalendarDate(nextDate);
    };

    return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-4">
            <button onClick={() => changeMonth(-1)} className="p-2 hover:bg-white rounded-xl border border-slate-200 text-slate-600 transition-all"><ChevronLeft size={20} /></button>
            <h3 className="font-bold text-lg text-slate-900 min-w-[150px] text-center">{monthNames[month]} {year}</h3>
            <button onClick={() => changeMonth(1)} className="p-2 hover:bg-white rounded-xl border border-slate-200 text-slate-600 transition-all"><ChevronRight size={20} /></button>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setCurrentCalendarDate(new Date())} className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">Today</button>
          </div>
        </div>
        
        <div className="grid grid-cols-7 border-b border-slate-100">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
            <div key={d} className="py-3 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/30">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 auto-rows-[100px] md:auto-rows-[120px]">
          {days.map((day, idx) => {
            const dateStr = day ? `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` : null;
            const dayAppointments = dateStr ? appointments.filter(a => a.availability_slots?.slot_date === dateStr) : [];
            const isToday = day && new Date().toDateString() === new Date(year, month, day).toDateString();

            return (
              <div key={idx} className={`border-r border-b border-slate-100 p-2 overflow-hidden hover:bg-slate-50/50 transition-all ${!day ? 'bg-slate-50/20' : ''}`}>
                {day && (
                  <div className="flex flex-col h-full">
                    <span className={`text-xs font-bold mb-1 w-6 h-6 flex items-center justify-center rounded-lg ${isToday ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500'}`}>
                      {day}
                    </span>
                    <div className="space-y-1 overflow-y-auto custom-scrollbar">
                      {dayAppointments.slice(0, 3).map(app => (
                        <div key={app.id} className={`text-[9px] px-1.5 py-0.5 rounded border truncate font-medium ${app.status === 'confirmed' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-brand-50 border-brand-100 text-brand-700'}`}>
                          {app.availability_slots?.start_time.substring(0, 5)} {app.patients?.name}
                        </div>
                      ))}
                      {dayAppointments.length > 3 && (
                        <div className="text-[9px] text-slate-400 font-bold px-1.5">+{dayAppointments.length - 3} more</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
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
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-12 flex flex-col items-center justify-center text-slate-400">
                <Loader2 size={32} className="animate-spin mb-4 text-brand-600" />
                <p className="font-medium">Syncing database...</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-slate-50/50">
                <div className="flex flex-col gap-1">
                    <h3 className="font-bold text-lg text-slate-900">
                    {userRole === 'patient' ? 'My Booking Details' : (limit ? 'Recent Records' : 'Appointments List')}
                    </h3>
                    {!limit && userRole !== 'patient' && (
                        <p className="text-xs text-slate-500 font-medium">Viewing {displayData.length} records</p>
                    )}
                </div>
                <div className="flex w-full sm:w-auto gap-3">
                    {userRole !== 'patient' && !limit && (
                        <div className="flex bg-slate-100 p-1 rounded-xl">
                            <button 
                                onClick={() => setAppointmentViewMode('list')}
                                className={`p-2 rounded-lg transition-all ${appointmentViewMode === 'list' ? 'bg-white shadow-sm text-brand-600' : 'text-slate-500'}`}
                            >
                                <List size={18} />
                            </button>
                            <button 
                                onClick={() => setAppointmentViewMode('calendar')}
                                className={`p-2 rounded-lg transition-all ${appointmentViewMode === 'calendar' ? 'bg-white shadow-sm text-brand-600' : 'text-slate-500'}`}
                            >
                                <CalendarIcon size={18} />
                            </button>
                        </div>
                    )}
                    {userRole !== 'patient' && (
                        <button 
                            onClick={() => setIsModalOpen(true)}
                            className="flex-1 sm:flex-none bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand-500/20 active:scale-95"
                        >
                            <Plus size={18} /> New Booking
                        </button>
                    )}
                </div>
            </div>

            {/* Desktop View Table */}
            <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider font-bold">
                            <th className="px-6 py-4">Patient</th>
                            {userRole !== 'doctor' && <th className="px-6 py-4">Doctor</th>}
                            <th className="px-6 py-4">Date & Slot</th>
                            <th className="px-6 py-4">Treatment</th>
                            <th className="px-6 py-4">Status</th>
                            {userRole !== 'patient' && <th className="px-6 py-4 text-right">Actions</th>}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {displayData.length > 0 ? displayData.map((app) => (
                            <tr key={app.id} className="hover:bg-brand-50/30 transition-colors">
                                <td className="px-6 py-4">
                                    <span className="font-bold text-slate-900 block">{app.patients?.name || 'Unknown'}</span>
                                    <span className="text-xs text-slate-500 flex items-center gap-1"><Phone size={10} /> {app.patients?.phone}</span>
                                </td>
                                {userRole !== 'doctor' && <td className="px-6 py-4 text-sm font-medium text-slate-700">{app.dentists?.name}</td>}
                                <td className="px-6 py-4 text-sm text-slate-600">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-slate-900">{app.availability_slots?.slot_date}</span>
                                        <span className="text-xs text-slate-500">{app.availability_slots?.start_time}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">{app.reason}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(app.status)}`}>
                                        {app.status}
                                    </span>
                                </td>
                                {userRole !== 'patient' && (
                                  <td className="px-6 py-4 text-right">
                                      <button className="text-slate-400 hover:text-brand-600 p-2 rounded-lg hover:bg-brand-50 transition-all">
                                          <MoreVertical size={18} />
                                      </button>
                                  </td>
                                )}
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={userRole === 'patient' ? 4 : 6} className="px-6 py-12 text-center text-slate-500 italic">
                                    No records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile View Stacked Cards (Rule Adherence) */}
            <div className="md:hidden divide-y divide-slate-100">
                {displayData.length > 0 ? displayData.map((app) => (
                    <div key={app.id} className="p-4 bg-white space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs text-slate-400 font-bold uppercase block mb-1">Patient</span>
                            <span className="font-bold text-slate-900 text-lg">{app.patients?.name || 'Unknown'}</span>
                          </div>
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(app.status)}`}>
                              {app.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            {userRole !== 'doctor' && (
                              <div>
                                  <span className="text-xs text-slate-400 font-bold uppercase block mb-0.5">Doctor</span>
                                  <span className="text-slate-700 font-medium">{app.dentists?.name}</span>
                              </div>
                            )}
                            <div>
                                <span className="text-xs text-slate-400 font-bold uppercase block mb-0.5">Treatment</span>
                                <span className="text-slate-700 font-medium">{app.reason}</span>
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 font-bold uppercase block mb-0.5">Date</span>
                                <span className="text-slate-700 font-medium">{app.availability_slots?.slot_date}</span>
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 font-bold uppercase block mb-0.5">Time</span>
                                <span className="text-slate-700 font-medium">{app.availability_slots?.start_time}</span>
                            </div>
                        </div>
                        {userRole !== 'patient' && (
                          <div className="pt-2 flex gap-2">
                              <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl text-sm font-bold transition-all">
                                  Edit Details
                              </button>
                              <button className="p-2.5 bg-slate-50 text-slate-400 rounded-xl border border-slate-200">
                                  <MoreVertical size={18} />
                              </button>
                          </div>
                        )}
                    </div>
                )) : (
                    <div className="p-12 text-center text-slate-400 italic">No information available.</div>
                )}
            </div>

            {limit && displayData.length > 0 && userRole !== 'patient' && (
                <div className="p-4 border-t border-slate-100 bg-slate-50/50">
                    <button onClick={() => setActiveTab('appointments')} className="w-full text-brand-600 font-bold text-sm hover:text-brand-700 hover:underline">
                        View All Records
                    </button>
                </div>
            )}
        </div>
    );
  };

  const PatientsView = () => {
    if (userRole === 'patient') return null;
    return (
     <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col min-h-[500px] overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-slate-50/50">
            <h3 className="font-bold text-lg text-slate-900">Patient Directory</h3>
            <div className="flex w-full sm:w-auto gap-3">
                <button className="flex-1 sm:flex-none px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all">Export</button>
                {userRole === 'admin' && (
                  <button className="flex-1 sm:flex-none px-4 py-2.5 bg-brand-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-500/20 active:scale-95 transition-all">+ New</button>
                )}
            </div>
        </div>
        
        {/* Desktop View Table */}
        <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider font-bold">
                        <th className="px-6 py-4">Name</th>
                        <th className="px-6 py-4">Phone</th>
                        <th className="px-6 py-4">Email</th>
                        <th className="px-6 py-4">Registered On</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {patients.map((p) => (
                        <tr key={p.id} className="hover:bg-brand-50/30 transition-colors">
                            <td className="px-6 py-4 font-bold text-slate-900">{p.name}</td>
                            <td className="px-6 py-4 text-slate-600 font-medium">{p.phone}</td>
                            <td className="px-6 py-4 text-slate-600">{p.email || '-'}</td>
                            <td className="px-6 py-4 text-slate-500 text-sm">{new Date(p.created_at).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {/* Mobile View Stacked Cards (Rule Adherence) */}
        <div className="md:hidden divide-y divide-slate-100">
            {patients.map((p) => (
                <div key={p.id} className="p-4 bg-white space-y-2">
                    <div className="mb-2">
                        <span className="text-xs text-slate-400 font-bold uppercase block mb-0.5">Full Name</span>
                        <span className="font-bold text-slate-900 text-lg">{p.name}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1 text-sm">
                        <div className="flex justify-between py-1 border-b border-slate-50">
                            <span className="text-slate-400 font-semibold">Phone:</span>
                            <span className="text-slate-900 font-bold">{p.phone}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-50">
                            <span className="text-slate-400 font-semibold">Email:</span>
                            <span className="text-slate-900 font-bold">{p.email || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between py-1">
                            <span className="text-slate-400 font-semibold">Registered:</span>
                            <span className="text-slate-900 font-bold">{new Date(p.created_at).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
    );
  };

  const SettingsView = () => {
    if (userRole !== 'admin') return null;
    const [subTab, setSubTab] = useState<'general' | 'doctors' | 'schedule'>('general');
    const [isGenerating, setIsGenerating] = useState(false);
    
    // Doctor Add State
    const [newDoctor, setNewDoctor] = useState({ name: '', specialization: '', phone: '', email: '', password: 'Password123!' });
    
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
            const { error: profileError } = await supabase.from('dentists').insert([{
              name: newDoctor.name,
              specialization: newDoctor.specialization,
              email: newDoctor.email,
              phone: newDoctor.phone
            }]);
            
            if (profileError) throw profileError;
            
            alert('Doctor registered in database. Email login would be created via Admin API in production.');
            setNewDoctor({ name: '', specialization: '', phone: '', email: '', password: 'Password123!' });
            fetchDentists();
        } catch (err: any) {
            alert('Error adding doctor: ' + err.message);
        }
    };

    const handleDeleteDoctor = async (id: string) => {
        if (!confirm('Remove this specialist from the directory?')) return;
        try {
            const { error } = await supabase.from('dentists').delete().eq('id', id);
            if (error) throw error;
            fetchDentists();
        } catch (err: any) {
             alert('Error: ' + err.message);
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
            alert('Failed: ' + err.message);
        } finally {
            setIsGenerating(false);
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
                                    <th className="px-6 py-4">Field</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {dentists.map(doc => (
                                    <tr key={doc.id} className="hover:bg-brand-50/30">
                                        <td className="px-6 py-4 font-bold text-slate-900">{doc.name}</td>
                                        <td className="px-6 py-4 text-slate-600 font-medium">{doc.specialization}</td>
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
                        <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-slate-800 transition-all shadow-lg active:scale-95">
                            Grant Access
                        </button>
                    </form>
                </div>
            </div>
        )}

        {subTab === 'schedule' && (
             <div className="bg-white rounded-3xl border border-slate-200 shadow-sm">
                <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-brand-50 rounded-2xl text-brand-600 shadow-sm"><CalendarCheck size={24} /></div>
                        <h3 className="text-xl font-bold text-slate-900">Batch Slot Generator</h3>
                    </div>
                    <form onSubmit={handleGenerateSlots} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Doctor</label>
                            <select 
                                required
                                value={slotConfig.dentistId}
                                onChange={e => setSlotConfig({...slotConfig, dentistId: e.target.value})}
                                className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none font-medium"
                            >
                                <option value="">Select Doctor...</option>
                                {dentists.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Start Date</label>
                            <input required type="date" value={slotConfig.startDate} onChange={e => setSlotConfig({...slotConfig, startDate: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">End Date</label>
                            <input required type="date" value={slotConfig.endDate} onChange={e => setSlotConfig({...slotConfig, endDate: e.target.value})} className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none" />
                        </div>
                        <button 
                            type="submit" 
                            disabled={isGenerating}
                            className="col-span-1 md:col-span-2 w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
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

  const PatientPortalView = () => {
    if (userRole !== 'patient') return null;
    const booking = appointments[0];
    if (!booking) return <div className="p-12 text-center text-slate-400 italic">No active booking found.</div>;

    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
        <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-xl shadow-brand-900/5 border border-slate-100 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-brand-50 rounded-full opacity-50 blur-3xl"></div>
             <div className="w-20 h-20 bg-brand-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-brand-500/20">
                <UserCircle size={48} />
             </div>
             <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome, {booking.patients?.name}</h2>
             <p className="text-slate-500">You are accessing your records via guest secure link.</p>
             <div className="mt-8 flex flex-wrap justify-center gap-3">
                <span className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest ${getStatusColor(booking.status)}`}>
                  Status: {booking.status}
                </span>
                <span className="px-4 py-2 bg-slate-100 rounded-full text-xs font-bold text-slate-600 uppercase tracking-widest">
                  ID: #{booking.id.substring(0, 8)}
                </span>
             </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
             <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <ClipboardList className="text-brand-600" size={20} /> Appointment Info
             </h3>
             <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Doctor</span>
                  <span className="text-slate-900 font-bold text-lg">{booking.dentists?.name}</span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Treatment</span>
                  <span className="text-slate-900 font-bold text-lg">{booking.reason}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Date</span>
                    <span className="text-slate-900 font-bold text-lg">{booking.availability_slots?.slot_date}</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Time</span>
                    <span className="text-slate-900 font-bold text-lg">{booking.availability_slots?.start_time}</span>
                  </div>
                </div>
             </div>
          </div>

          <div className="bg-slate-900 rounded-[32px] p-8 text-white relative overflow-hidden">
             <div className="absolute bottom-0 right-0 -mb-10 -mr-10 w-40 h-40 bg-brand-600 rounded-full opacity-20 blur-3xl"></div>
             <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <MapPin className="text-brand-400" size={20} /> Clinic Location
             </h3>
             <p className="text-slate-400 mb-6 text-sm">
               Smile 'n' Shine Dental Care Centre<br/>
               44, Madhya Marg, DLF City II<br/>
               Gurgaon 122002
             </p>
             <a 
               href="https://maps.google.com/?q=Smile+'n'+Shine+Dental+Care+Centre+Gurgaon" 
               target="_blank" 
               className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 rounded-xl text-sm font-bold hover:bg-brand-700 transition-all"
             >
               Open Navigation <ArrowUpRight size={16} />
             </a>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    if (userRole === 'patient') return <PatientPortalView />;
    
    switch (activeTab) {
        case 'overview':
            return (
                <div className="animate-fade-in-up">
                    <StatsCards />
                    <AppointmentsTable limit={8} />
                </div>
            );
        case 'appointments':
            return (
              <div className="animate-fade-in-up flex flex-col gap-6">
                {appointmentViewMode === 'calendar' ? <CalendarView /> : <AppointmentsTable />}
              </div>
            );
        case 'patients':
            return <div className="animate-fade-in-up"><PatientsView /></div>;
        case 'settings':
            return <SettingsView />;
        default:
            return <AppointmentsTable />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans overflow-hidden">
      
      {/* Sidebar Drawer */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-300 flex-shrink-0 flex flex-col transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-20 flex items-center px-6 border-b border-slate-800">
          <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mr-3 shadow-lg shadow-brand-900/40">S</div>
          <div className="flex flex-col">
            <span className="font-bold text-white text-base tracking-tight leading-none">Smile Portal</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1 capitalize">{userRole} view</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          {userRole !== 'patient' ? (
            <>
              <NavItem id="overview" label="Dashboard" icon={LayoutDashboard} roles={['admin', 'doctor']} />
              <NavItem id="appointments" label="Appointments" icon={Calendar} roles={['admin', 'doctor']} />
              <NavItem id="patients" label="Patients" icon={Users} roles={['admin', 'doctor']} />
              <div className="pt-8 mt-8 border-t border-slate-800">
                <NavItem id="settings" label="Admin Settings" icon={Settings} roles={['admin']} />
              </div>
            </>
          ) : (
            <NavItem id="overview" label="My Treatment" icon={UserCheck} roles={['patient']} />
          )}
        </nav>

        <div className="p-4 border-t border-slate-800">
            <button onClick={handleLogout} className="w-full flex items-center px-4 py-3 text-sm font-bold text-slate-500 hover:text-white transition-all rounded-xl hover:bg-slate-800">
                <LogOut size={18} className="mr-3" /> Sign Out
            </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Modern Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex-shrink-0 flex items-center justify-between px-4 sm:px-8">
            <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-2.5 text-slate-500 hover:bg-slate-50 rounded-xl md:hidden transition-all border border-slate-100"
                >
                  <Menu size={24} />
                </button>
                <div className="hidden md:flex items-center text-slate-400 text-xs font-bold uppercase tracking-widest">
                    <span>{userRole}</span> <ChevronRight size={12} className="mx-2" /> <span className="text-slate-900 capitalize">{activeTab}</span>
                </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                {userRole !== 'patient' && (
                  <div className="relative hidden lg:block">
                      <Search size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                      <input 
                          type="text" 
                          placeholder="Search database..." 
                          className="pl-12 pr-6 py-2.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 outline-none w-72 transition-all font-medium"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                      />
                  </div>
                )}
                <button className="p-2.5 text-slate-500 hover:bg-brand-50 hover:text-brand-600 rounded-2xl relative transition-all">
                    <Bell size={20} />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-brand-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="flex items-center gap-3 pl-2 sm:pl-4 sm:border-l border-slate-100">
                  <div className="flex flex-col text-right hidden sm:flex">
                    <span className="text-sm font-bold text-slate-900 leading-none">
                      {userRole === 'patient' ? appointments[0]?.patients?.name || 'Guest User' : 'Staff Member'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-1">{userRole} Access</span>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-brand-600 flex items-center justify-center text-white font-bold shadow-lg shadow-brand-500/20">
                      {userRole.substring(0, 1).toUpperCase()}
                  </div>
                </div>
            </div>
        </header>

        {/* Dynamic Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10 bg-slate-50/30">
            {renderContent()}
        </main>
      </div>

      {/* Modern Booking Modal */}
      {isModalOpen && userRole !== 'patient' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-md p-4">
            <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-xl overflow-hidden animate-fade-in-up border border-white/20">
                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div>
                      <h3 className="font-bold text-xl text-slate-900">Add Appointment</h3>
                      <p className="text-xs text-slate-500 mt-1">Manual booking for clinical staff.</p>
                    </div>
                    <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-full transition-all">
                        <X size={24} />
                    </button>
                </div>
                <form onSubmit={handleBookAppointment} className="p-8 space-y-6 max-h-[75vh] overflow-y-auto">
                    <div className="space-y-4">
                        <h4 className="text-xs font-bold text-brand-600 uppercase tracking-widest flex items-center gap-2">
                             <Users size={16} /> Patient Information
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Full Name</label>
                                <input required name="patientName" value={bookingForm.patientName} onChange={handleInputChange} type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Phone</label>
                                <input required name="patientPhone" value={bookingForm.patientPhone} onChange={handleInputChange} type="tel" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm" />
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email</label>
                                <input name="patientEmail" value={bookingForm.patientEmail} onChange={handleInputChange} type="email" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-6 border-t border-slate-100">
                         <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2">
                             <CalendarDays size={16} /> Booking Details
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Doctor</label>
                                <select required name="dentistId" value={bookingForm.dentistId} onChange={handleInputChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm font-medium">
                                    <option value="">Select a specialist...</option>
                                    {dentists.map((doc) => (
                                        <option key={doc.id} value={doc.id}>{doc.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Date</label>
                                <input required name="date" value={bookingForm.date} onChange={handleInputChange} type="date" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm font-medium" />
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Time Slot</label>
                                <select required name="slotId" value={bookingForm.slotId} onChange={handleInputChange} disabled={!bookingForm.dentistId || isSlotsLoading} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm font-medium disabled:bg-slate-50">
                                    <option value="">{isSlotsLoading ? "Fetching..." : "Select time..."}</option>
                                    {availableSlots.map((slot) => (
                                        <option key={slot.id} value={slot.id}>{slot.start_time.substring(0, 5)}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="sm:col-span-2">
                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Treatment</label>
                                <select required name="reason" value={bookingForm.reason} onChange={handleInputChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-sm font-medium">
                                    <option value="General Consultation">General Consultation</option>
                                    <option value="Root Canal">Root Canal</option>
                                    <option value="Dental Implant">Dental Implant</option>
                                    <option value="Orthodontics">Orthodontics</option>
                                    <option value="Scaling">Scaling / Cleaning</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 flex flex-col sm:flex-row gap-4">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-8 py-3.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-all">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 px-8 py-3.5 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 transition-all shadow-xl shadow-brand-500/30">
                            Confirm Appointment
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};
