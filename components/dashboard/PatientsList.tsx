
import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { DB_Patient, UserRole } from '../../types';

interface PatientsListProps {
  patients: DB_Patient[];
  userRole: UserRole;
  searchTerm: string;
}

export const PatientsList: React.FC<PatientsListProps> = ({ patients, userRole, searchTerm }) => {
  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (p.email && p.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
    p.phone.includes(searchTerm)
  );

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
                   {filteredPatients.map((p) => (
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

       <div className="md:hidden divide-y divide-slate-100">
           {filteredPatients.map((p) => (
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
