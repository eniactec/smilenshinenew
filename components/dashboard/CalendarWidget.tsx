
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DB_Appointment_Joined, UserRole } from '../../types';

interface CalendarWidgetProps {
  appointments: DB_Appointment_Joined[];
  userRole: UserRole;
}

export const CalendarWidget: React.FC<CalendarWidgetProps> = ({ appointments, userRole }) => {
  const [currentCalendarDate, setCurrentCalendarDate] = useState(new Date());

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
    setCurrentCalendarDate((prev) => {
      const newDate = new Date(prev);
      newDate.setDate(1); // Reset to 1st to avoid skipping months with fewer days
      newDate.setMonth(newDate.getMonth() + offset);
      return newDate;
    });
  };

  const goToToday = () => {
      setCurrentCalendarDate(new Date());
  };

  return (
    <div className="bg-white/50 rounded-b-3xl overflow-hidden flex flex-col h-full animate-fade-in">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
        <div className="flex items-center gap-4">
          <button onClick={() => changeMonth(-1)} className="p-2 hover:bg-white rounded-xl border border-slate-200 text-slate-600 transition-all"><ChevronLeft size={20} /></button>
          <h3 className="font-bold text-lg text-slate-900 min-w-[150px] text-center">{monthNames[month]} {year}</h3>
          <button onClick={() => changeMonth(1)} className="p-2 hover:bg-white rounded-xl border border-slate-200 text-slate-600 transition-all"><ChevronRight size={20} /></button>
        </div>
        <div className="flex gap-2">
          <button 
            type="button"
            onClick={goToToday} 
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all active:scale-95"
          >
            Today
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 border-b border-slate-100">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
          <div key={d} className="py-3 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/30">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 auto-rows-[120px] md:auto-rows-[140px] bg-white">
        {days.map((day, idx) => {
          const dateStr = day ? `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` : null;
          const dayAppointments = dateStr ? appointments.filter(a => a.availability_slots?.slot_date === dateStr) : [];
          const isToday = day && new Date().toDateString() === new Date(year, month, day).toDateString();

          return (
            <div key={idx} className={`border-r border-b border-slate-100 p-1.5 overflow-hidden hover:bg-slate-50/50 transition-all ${!day ? 'bg-slate-50/20' : ''}`}>
              {day && (
                <div className="flex flex-col h-full">
                  <span className={`text-xs font-bold mb-1 w-6 h-6 flex items-center justify-center rounded-lg ${isToday ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500'}`}>
                    {day}
                  </span>
                  <div className="space-y-1 overflow-y-auto custom-scrollbar flex-grow">
                    {dayAppointments.slice(0, 4).map(app => (
                      <div 
                          key={app.id} 
                          title={`Patient: ${app.patients?.name}\nDr: ${app.dentists?.name}\n${app.reason}`}
                          className={`text-[9px] px-1.5 py-1 rounded border cursor-help ${app.status === 'confirmed' ? 'bg-emerald-50 border-emerald-100 text-emerald-900' : 'bg-brand-50 border-brand-100 text-brand-900'}`}
                      >
                        <div className="flex justify-between items-center mb-0.5 border-b border-black/5 pb-0.5">
                            <span className="font-bold">{app.availability_slots?.start_time.substring(0, 5)}</span>
                            {userRole === 'admin' && (
                              <span className="bg-white/80 px-1 rounded text-slate-600 font-bold truncate max-w-[50px] ml-1">
                                  {app.dentists?.name.split(' ')[1] || 'Doc'}
                              </span>
                            )}
                        </div>
                        <div className="truncate font-medium">{app.patients?.name}</div>
                      </div>
                    ))}
                    {dayAppointments.length > 4 && (
                      <div className="text-[9px] text-slate-400 font-bold px-1.5 pt-1 text-center">+{dayAppointments.length - 4} more</div>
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
