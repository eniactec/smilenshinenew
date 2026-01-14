
import React from 'react';
import { CheckCircle, Users, Clock, ArrowUpRight } from 'lucide-react';
import { DB_Appointment_Joined, DB_Patient, UserRole } from '../../types';

interface StatsProps {
  appointments: DB_Appointment_Joined[];
  patients: DB_Patient[];
  userRole: UserRole;
}

export const Stats: React.FC<StatsProps> = ({ appointments, patients, userRole }) => {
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
