
import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Phone, Mail, Globe, MessageSquare, Send, Loader2, CheckCircle2, AlertOctagon, Archive, HelpCircle } from 'lucide-react';
import { DB_Enquiry, DB_EnquiryNote } from '../../types';
import { supabase } from '../../lib/supabase';

interface Props {
  enquiry: DB_Enquiry | null;
  isOpen: boolean;
  onClose: () => void;
  onConvert: (enquiry: DB_Enquiry) => void;
  refreshData: () => void;
}

export const EnquiryDetailsModal: React.FC<Props> = ({ enquiry, isOpen, onClose, onConvert, refreshData }) => {
  const [notes, setNotes] = useState<DB_EnquiryNote[]>([]);
  const [newNote, setNewNote] = useState('');
  const [loadingNotes, setLoadingNotes] = useState(false);
  const [sendingNote, setSendingNote] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    if (isOpen && enquiry) {
        fetchNotes(enquiry.id);
    }
  }, [isOpen, enquiry]);

  const fetchNotes = async (id: string) => {
      setLoadingNotes(true);
      const { data } = await supabase
        .from('enquiry_notes')
        .select('*')
        .eq('enquiry_id', id)
        .order('created_at', { ascending: true });
      setNotes(data || []);
      setLoadingNotes(false);
  };

  const handleAddNote = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!newNote.trim() || !enquiry) return;
      setSendingNote(true);
      
      const { error } = await supabase.from('enquiry_notes').insert([{
          enquiry_id: enquiry.id,
          note: newNote
      }]);

      if (!error) {
          setNewNote('');
          fetchNotes(enquiry.id);
      }
      setSendingNote(false);
  };

  const updateStatus = async (status: string) => {
      if (!enquiry) return;
      setUpdatingStatus(true);
      await supabase.from('enquiries').update({ status }).eq('id', enquiry.id);
      await refreshData();
      setUpdatingStatus(false);
      onClose();
  };

  if (!isOpen || !enquiry) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden animate-scale-in flex flex-col md:flex-row h-[80vh] md:h-[700px]">
         
         {/* Left Side: Details */}
         <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto bg-white border-r border-slate-100 flex flex-col">
             <div className="flex justify-between items-start mb-6">
                 <div>
                     <h3 className="text-2xl font-bold text-slate-900 mb-1">{enquiry.name}</h3>
                     <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">ID: {enquiry.id.slice(0,8)}</span>
                 </div>
                 <button onClick={onClose} className="md:hidden text-slate-400"><X size={24} /></button>
             </div>

             <div className="space-y-6 flex-grow">
                 <div className="grid grid-cols-2 gap-4">
                     <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                         <Phone size={18} className="text-slate-400" />
                         <div>
                             <p className="text-[10px] text-slate-400 font-bold uppercase">Phone</p>
                             <p className="text-sm font-medium text-slate-900">{enquiry.phone}</p>
                         </div>
                     </div>
                     <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                         <Mail size={18} className="text-slate-400" />
                         <div>
                             <p className="text-[10px] text-slate-400 font-bold uppercase">Email</p>
                             <p className="text-sm font-medium text-slate-900 truncate max-w-[120px]" title={enquiry.email || ''}>{enquiry.email || 'N/A'}</p>
                         </div>
                     </div>
                 </div>

                 <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                     <Globe size={18} className="text-slate-400" />
                     <div>
                         <p className="text-[10px] text-slate-400 font-bold uppercase">Source Page</p>
                         <p className="text-sm font-medium text-slate-900">{enquiry.source_page}</p>
                     </div>
                 </div>

                 <div>
                     <p className="text-xs font-bold text-slate-400 uppercase mb-2">Message</p>
                     <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                         {enquiry.message}
                     </div>
                 </div>
             </div>

             {/* Actions */}
             <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
                 <button 
                    onClick={() => { onConvert(enquiry); onClose(); }}
                    className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
                 >
                     <Calendar size={18} /> Convert to Appointment
                 </button>
                 
                 <div className="grid grid-cols-2 gap-2">
                     <button disabled={updatingStatus} onClick={() => updateStatus('follow_up')} className="px-3 py-2 border border-amber-200 bg-amber-50 text-amber-700 rounded-lg text-xs font-bold hover:bg-amber-100 transition-colors flex flex-col items-center gap-1">
                         <MessageSquare size={14} /> Follow Up
                     </button>
                     <button disabled={updatingStatus} onClick={() => updateStatus('general')} className="px-3 py-2 border border-slate-200 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors flex flex-col items-center gap-1">
                         <HelpCircle size={14} /> Mark General
                     </button>
                     <button disabled={updatingStatus} onClick={() => { onConvert(enquiry); onClose(); }} className="px-3 py-2 border border-emerald-200 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-colors flex flex-col items-center gap-1">
                         <CheckCircle2 size={14} /> Mark Converted
                     </button>
                     <button disabled={updatingStatus} onClick={() => updateStatus('spam')} className="px-3 py-2 border border-red-200 bg-red-50 text-red-700 rounded-lg text-xs font-bold hover:bg-red-100 transition-colors flex flex-col items-center gap-1">
                         <AlertOctagon size={14} /> Mark Spam
                     </button>
                 </div>
             </div>
         </div>

         {/* Right Side: Timeline/Notes */}
         <div className="md:w-1/2 bg-slate-50 p-6 md:p-8 flex flex-col h-full">
             <div className="flex justify-between items-center mb-6">
                 <h4 className="font-bold text-slate-800">Activity & Notes</h4>
                 <button onClick={onClose} className="hidden md:block text-slate-400 hover:bg-white p-2 rounded-full transition-all"><X size={20} /></button>
             </div>

             <div className="flex-grow overflow-y-auto space-y-4 mb-4 pr-2">
                 <div className="flex gap-3">
                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 border border-blue-200">
                         <User size={14} />
                     </div>
                     <div>
                         <div className="bg-white p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl border border-slate-200 shadow-sm">
                             <p className="text-sm text-slate-700">Enquiry received from <strong>{enquiry.source_page}</strong>.</p>
                         </div>
                         <span className="text-[10px] text-slate-400 ml-1 mt-1 block">{new Date(enquiry.created_at).toLocaleString()}</span>
                     </div>
                 </div>

                 {notes.map(note => (
                     <div key={note.id} className="flex gap-3">
                         <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 shrink-0 border border-amber-200">
                             <MessageSquare size={14} />
                         </div>
                         <div>
                             <div className="bg-white p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl border border-slate-200 shadow-sm">
                                 <p className="text-sm text-slate-700 whitespace-pre-wrap">{note.note}</p>
                             </div>
                             <span className="text-[10px] text-slate-400 ml-1 mt-1 block">{new Date(note.created_at).toLocaleString()}</span>
                         </div>
                     </div>
                 ))}
                 
                 {loadingNotes && <div className="text-center py-4"><Loader2 className="animate-spin mx-auto text-slate-400" /></div>}
             </div>

             <form onSubmit={handleAddNote} className="relative">
                 <input 
                    type="text" 
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Add an internal remark..."
                    className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white shadow-sm"
                 />
                 <button 
                    type="submit" 
                    disabled={!newNote.trim() || sendingNote}
                    className="absolute right-2 top-2 p-1.5 bg-brand-600 text-white rounded-lg hover:bg-brand-700 disabled:opacity-50 transition-colors"
                 >
                     {sendingNote ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                 </button>
             </form>
         </div>
      </div>
    </div>
  );
};
