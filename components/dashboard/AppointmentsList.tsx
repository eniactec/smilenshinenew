
import React, { useState, useEffect } from 'react';
import { Loader2, List, Calendar as CalendarIcon, Plus, Phone, MoreVertical, Edit2, CalendarDays, History } from 'lucide-react';
import { DB_Appointment_Joined, UserRole } from '../../types';
import { CalendarWidget } from './CalendarWidget';

interface AppointmentsListProps {
  appointments: DB_Appointment_Joined[];
  userRole: UserRole;
  searchTerm: string;
  isLoading: boolean;
  limit?: number;
  defaultFilter?: 'all' | 'today' | 'upcoming';
  onNewBooking?: () => void;
  onEditBooking?: (appointment: DB_Appointment_Joined) => void;
  setActiveTab?: (tab: string) => void;
}

export const AppointmentsList: React.FC<AppointmentsListProps> = ({ 
  appointments, 
  userRole, 
  searchTerm, 
  isLoading, 
  limit, 
  defaultFilter = 'all',
  onNewBooking,
  onEditBooking,
  setActiveTab
}) => {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [filter, setFilter] = useState<'all' | 'today' | 'upcoming'>(defaultFilter);

  useEffect(() => {
      setFilter(defaultFilter);
  }, [defaultFilter]);

  const today = new Date().toISOString().split('T')[0];

  const filtered = appointments.filter(app => {
      // Search Text
      const matchesSearch = (app.patients?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                            (app.dentists?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
      if (!matchesSearch) return false;

      const appDate = app.availability_slots?.slot_date || '';

      // Tab Filters
      if (filter === 'today') {
          return appDate === today;
      }
      if (filter === 'upcoming') {
          return appDate >= today;
      }
      return true;
  });

  const displayData = limit ? filtered.slice(0, limit) : filtered;
  
  // Only allow calendar toggle if NOT in limited view (overview)
  const showCalendar = viewMode === 'calendar' && !limit;

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'confirmed': return 'bg-emerald-100 text-emerald-700';
      case 'booked': return 'bg-amber-100 text-amber-700';
      case 'completed': return 'bg-slate-100 text-slate-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  if (isLoading) {
      return (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-12 flex flex-col items-center justify-center text-slate-400">
              <Loader2 size={32} className="animate-spin mb-4 text-brand-600" />
              <p className="font-medium">Syncing database...</p>
          </div>
      );
  }

  // Title Logic
  const getTitle = () => {
      if (userRole === 'patient') return 'My Booking Details';
      if (showCalendar) return 'Monthly Schedule';
      if (filter === 'today') return "Today's Schedule";
      if (filter === 'upcoming') return "Upcoming Appointments";
      return 'All Appointments';
  };

  return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-slate-50/50">
              <div className="flex flex-col gap-1">
                  <h3 className="font-bold text-lg text-slate-900">{getTitle()}</h3>
                  {!limit && userRole !== 'patient' && (
                      <p className="text-xs text-slate-500 font-medium">
                          {showCalendar ? `Viewing ${appointments.length} scheduled items` : `Viewing ${displayData.length} records`}
                      </p>
                  )}
              </div>
              <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
                  
                  {/* Filters - Only show in List Mode */}
                  {userRole !== 'patient' && !showCalendar && (
                      <div className="flex bg-slate-100 p-1 rounded-xl">
                          <button 
                              onClick={() => setFilter('today')}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${filter === 'today' ? 'bg-white shadow-sm text-brand-600' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                              <CalendarDays size={14} /> Today
                          </button>
                          <button 
                              onClick={() => setFilter('upcoming')}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${filter === 'upcoming' ? 'bg-white shadow-sm text-brand-600' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                              <CalendarIcon size={14} /> Upcoming
                          </button>
                          <button 
                              onClick={() => setFilter('all')}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${filter === 'all' ? 'bg-white shadow-sm text-brand-600' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                              <History size={14} /> All
                          </button>
                      </div>
                  )}

                  {/* View Toggles */}
                  {userRole !== 'patient' && !limit && (
                      <div className="flex bg-slate-100 p-1 rounded-xl">
                          <button 
                              onClick={() => setViewMode('list')}
                              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-brand-600' : 'text-slate-500 hover:text-slate-700'}`}
                              title="List View"
                          >
                              <List size={18} />
                          </button>
                          <button 
                              onClick={() => setViewMode('calendar')}
                              className={`p-2 rounded-lg transition-all ${viewMode === 'calendar' ? 'bg-white shadow-sm text-brand-600' : 'text-slate-500 hover:text-slate-700'}`}
                              title="Calendar View"
                          >
                              <CalendarIcon size={18} />
                          </button>
                      </div>
                  )}
                  {userRole !== 'patient' && onNewBooking && (
                      <button 
                          onClick={onNewBooking}
                          className="flex-1 sm:flex-none bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand-500/20 active:scale-95"
                      >
                          <Plus size={18} /> New Booking
                      </button>
                  )}
              </div>
          </div>

          {showCalendar ? (
              <CalendarWidget appointments={appointments} userRole={userRole} />
          ) : (
              <>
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
                                      {userRole !== 'doctor' && (
                                          <td className="px-6 py-4">
                                              <span className={`text-sm font-bold px-2 py-1 rounded-lg ${userRole === 'admin' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'text-slate-700'}`}>
                                                  {app.dentists?.name}
                                              </span>
                                          </td>
                                      )}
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
                                          <div className="flex justify-end gap-2">
                                            {onEditBooking && (
                                                <button 
                                                    onClick={() => onEditBooking(app)}
                                                    className="text-brand-600 hover:text-brand-800 p-2 rounded-lg hover:bg-brand-50 transition-all"
                                                    title="Edit Appointment"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                            )}
                                            <button className="text-slate-400 hover:text-slate-600 p-2 rounded-lg hover:bg-slate-100 transition-all">
                                                <MoreVertical size={18} />
                                            </button>
                                          </div>
                                      </td>
                                      )}
                                  </tr>
                              )) : (
                                  <tr>
                                      <td colSpan={userRole === 'patient' ? 4 : 6} className="px-6 py-12 text-center text-slate-500 italic">
                                          {filter === 'today' ? 'No appointments scheduled for today.' : 'No records found.'}
                                      </td>
                                  </tr>
                              )}
                          </tbody>
                      </table>
                  </div>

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
                                      <span className={`text-slate-700 font-medium ${userRole === 'admin' ? 'text-indigo-600 font-bold' : ''}`}>
                                          {app.dentists?.name}
                                      </span>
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
                                  {onEditBooking && (
                                      <button 
                                        onClick={() => onEditBooking(app)}
                                        className="flex-1 bg-brand-50 hover:bg-brand-100 text-brand-700 py-2.5 rounded-xl text-sm font-bold transition-all border border-brand-200"
                                      >
                                          Edit Details
                                      </button>
                                  )}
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

                  {limit && displayData.length > 0 && userRole !== 'patient' && setActiveTab && (
                      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
                          <button onClick={() => setActiveTab('appointments')} className="w-full text-brand-600 font-bold text-sm hover:text-brand-700 hover:underline">
                              View All Records
                          </button>
                      </div>
                  )}
              </>
          )}
      </div>
  );
};
