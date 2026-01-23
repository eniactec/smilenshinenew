
import React, { useState } from 'react';
import { Search, Filter, MessageSquare, ArrowRight, UserPlus, Phone, Globe, Calendar, Inbox, Archive, CheckCircle } from 'lucide-react';
import { DB_Enquiry } from '../../types';
import { EnquiryDetailsModal } from './EnquiryDetailsModal';

interface EnquiriesListProps {
  enquiries: DB_Enquiry[];
  onConvert: (enquiry: DB_Enquiry) => void;
  refreshData: () => void;
}

export const EnquiriesList: React.FC<EnquiriesListProps> = ({ enquiries, onConvert, refreshData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState<DB_Enquiry | null>(null);

  const filteredEnquiries = enquiries.filter(enq => {
    const matchesSearch = 
      enq.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      enq.phone.includes(searchTerm) || 
      (enq.email || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || enq.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Analytics
  const total = enquiries.length;
  const newCount = enquiries.filter(e => e.status === 'new').length;
  const convertedCount = enquiries.filter(e => e.status === 'converted').length;
  
  // Find top source page
  const sourceCounts: Record<string, number> = {};
  enquiries.forEach(e => {
      const page = e.source_page || '/';
      sourceCounts[page] = (sourceCounts[page] || 0) + 1;
  });
  const topSource = Object.keys(sourceCounts).reduce((a, b) => sourceCounts[a] > sourceCounts[b] ? a : b, 'N/A');

  const getStatusBadge = (status: string) => {
    switch(status) {
        case 'new': return 'bg-blue-100 text-blue-700';
        case 'converted': return 'bg-emerald-100 text-emerald-700';
        case 'follow_up': return 'bg-amber-100 text-amber-700';
        case 'general': return 'bg-slate-200 text-slate-700';
        case 'spam': return 'bg-red-100 text-red-700';
        default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <>
      <div className="space-y-6">
        {/* Analytics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
                <p className="text-slate-500 text-xs font-bold uppercase mb-1">Total</p>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center"><Inbox size={16}/></div>
                    <span className="text-2xl font-bold text-slate-900">{total}</span>
                </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
                <p className="text-slate-500 text-xs font-bold uppercase mb-1">Pending Action</p>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"><MessageSquare size={16}/></div>
                    <span className="text-2xl font-bold text-slate-900">{newCount}</span>
                </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
                <p className="text-slate-500 text-xs font-bold uppercase mb-1">Converted</p>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center"><UserPlus size={16}/></div>
                    <span className="text-2xl font-bold text-slate-900">{convertedCount}</span>
                </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
                <p className="text-slate-500 text-xs font-bold uppercase mb-1">Top Source</p>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center"><Globe size={16}/></div>
                    <span className="text-sm font-bold text-slate-900 truncate" title={topSource}>{topSource}</span>
                </div>
            </div>
        </div>

        {/* Filters and List */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-slate-50/50">
                <div className="flex items-center gap-3">
                    <h3 className="font-bold text-lg text-slate-900">Enquiries</h3>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                        <input 
                            type="text" 
                            placeholder="Search..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-8 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" 
                        />
                    </div>
                </div>
                
                <div className="flex gap-2 flex-wrap">
                    {['all', 'new', 'follow_up', 'general', 'converted', 'spam'].map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                                statusFilter === status ? 'bg-slate-800 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                        >
                            {status === 'all' ? 'All' : status.replace('_', ' ')}
                        </button>
                    ))}
                </div>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider font-bold">
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Name & Contact</th>
                            <th className="px-6 py-4">Message Snippet</th>
                            <th className="px-6 py-4">Source</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filteredEnquiries.map(enq => (
                            <tr key={enq.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4 text-xs text-slate-500 font-medium">
                                    {new Date(enq.created_at).toLocaleDateString()} <br/>
                                    {new Date(enq.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </td>
                                <td className="px-6 py-4">
                                    <span className="font-bold text-slate-900 block">{enq.name}</span>
                                    <span className="text-xs text-slate-500 flex items-center gap-1"><Phone size={10} /> {enq.phone}</span>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate" title={enq.message}>
                                    {enq.message}
                                </td>
                                <td className="px-6 py-4 text-xs text-slate-500">
                                    <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200 truncate max-w-[150px] inline-block">{enq.source_page}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(enq.status)}`}>
                                        {enq.status.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button 
                                        onClick={() => setSelectedEnquiry(enq)}
                                        className="text-brand-600 font-bold text-sm hover:underline"
                                    >
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredEnquiries.length === 0 && (
                            <tr><td colSpan={6} className="text-center py-12 text-slate-400">No enquiries found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile Stack */}
            <div className="md:hidden divide-y divide-slate-100">
                {filteredEnquiries.map(enq => (
                    <div key={enq.id} className="p-4 bg-white space-y-3">
                        <div className="flex justify-between items-start">
                            <div>
                                <span className="font-bold text-slate-900 text-lg block">{enq.name}</span>
                                <span className="text-xs text-slate-500">{new Date(enq.created_at).toLocaleDateString()}</span>
                            </div>
                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(enq.status)}`}>
                                {enq.status.replace('_', ' ')}
                            </span>
                        </div>
                        <div className="text-sm text-slate-700">
                            <p className="line-clamp-2">{enq.message}</p>
                        </div>
                        <div className="flex justify-between items-center pt-2">
                            <span className="text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded">{enq.source_page}</span>
                            <button 
                                onClick={() => setSelectedEnquiry(enq)}
                                className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50"
                            >
                                Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      <EnquiryDetailsModal 
        enquiry={selectedEnquiry} 
        isOpen={!!selectedEnquiry} 
        onClose={() => setSelectedEnquiry(null)}
        onConvert={onConvert}
        refreshData={refreshData}
      />
    </>
  );
};
