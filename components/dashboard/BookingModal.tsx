
import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { DB_Dentist, DB_Slot } from '../../types';
import { sendEmail } from '../../lib/brevo';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  dentists: DB_Dentist[];
  onBook: (formData: any) => Promise<void>;
  fetchSlots: (dentistId: string, date: string, findNextAvailable?: boolean) => Promise<string | null>;
  availableSlots: DB_Slot[];
  isSlotsLoading: boolean;
  initialData?: {
    name: string;
    phone: string;
    email?: string;
    reason?: string;
  } | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  dentists,
  onBook,
  fetchSlots,
  availableSlots,
  isSlotsLoading,
  initialData
}) => {
  const [bookingForm, setBookingForm] = useState({
    patientName: '',
    patientPhone: '',
    patientEmail: '',
    dentistId: '',
    slotId: '',
    reason: 'General Consultation',
    date: new Date().toISOString().split('T')[0]
  });
  const [isProcessing, setIsProcessing] = useState(false);

  // Pre-fill data if provided
  useEffect(() => {
    if (initialData && isOpen) {
        setBookingForm(prev => ({
            ...prev,
            patientName: initialData.name,
            patientPhone: initialData.phone,
            patientEmail: initialData.email || '',
            // If reason is part of pre-defined list, select it, else default
            reason: 'General Consultation' 
        }));
    } else if (!isOpen) {
        // Reset when closed
        setBookingForm({
            patientName: '',
            patientPhone: '',
            patientEmail: '',
            dentistId: '',
            slotId: '',
            reason: 'General Consultation',
            date: new Date().toISOString().split('T')[0]
        });
    }
  }, [initialData, isOpen]);

  // Updated handler to fetch slots with auto-advance when Doctor changes
  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setBookingForm(prev => ({ ...prev, [name]: value }));

    if (name === 'dentistId') {
        setBookingForm(prev => ({ ...prev, slotId: '' })); // Reset slot
        
        if (value && bookingForm.date) {
            // Enable auto-advance (true) to search for next available date if today is full
            const foundDate = await fetchSlots(value, bookingForm.date, true);
            if (foundDate && foundDate !== bookingForm.date) {
                setBookingForm(prev => ({ ...prev, date: foundDate }));
            }
        }
    }

    if (name === 'date') {
        setBookingForm(prev => ({ ...prev, slotId: '' })); // Reset slot
        if (bookingForm.dentistId && value) {
            // Strict date selection (false), do not auto-advance if user picks a specific date
            await fetchSlots(bookingForm.dentistId, value, false);
        }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.slotId) {
      alert("Please select a time slot.");
      return;
    }
    
    setIsProcessing(true);
    
    try {
        await onBook(bookingForm);

        // Get details for email
        const doctor = dentists.find(d => d.id === bookingForm.dentistId);
        const slot = availableSlots.find(s => s.id === bookingForm.slotId);
        const timeString = slot ? slot.start_time.substring(0, 5) : 'Scheduled Time';

        // Send Email Confirmation to Patient
        if (bookingForm.patientEmail) {
            await sendEmail(
                [{ email: bookingForm.patientEmail, name: bookingForm.patientName }],
                'Appointment Confirmation - Smile n Shine',
                `
                <h2>Appointment Confirmed</h2>
                <p>Dear ${bookingForm.patientName},</p>
                <p>Your appointment has been successfully booked.</p>
                <p><strong>Doctor:</strong> ${doctor?.name || 'Specialist'}</p>
                <p><strong>Date:</strong> ${bookingForm.date}</p>
                <p><strong>Time:</strong> ${timeString}</p>
                <p><strong>Reason:</strong> ${bookingForm.reason}</p>
                <br/>
                <p>Please arrive 10 minutes early. If you need to reschedule, call us at +91-124-4013186 or +91-7065891234.</p>
                `
            );
        }

        alert("Appointment booked successfully! Confirmation sent.");
        onClose();
        
    } catch (err: any) {
        alert(`Booking failed: ${err.message}`);
    } finally {
        setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-scale-in">
         <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h3 className="text-xl font-bold text-slate-900">New Appointment</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-200 rounded-full transition-all"><X size={20} /></button>
         </div>
         
         <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
             <div className="space-y-4">
                 <div>
                   <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Patient Name</label>
                   <input 
                     required
                     type="text" 
                     name="patientName"
                     value={bookingForm.patientName}
                     onChange={handleInputChange}
                     className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-all"
                     placeholder="John Doe"
                   />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                     <div>
                       <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Phone</label>
                       <input 
                         required
                         type="tel" 
                         name="patientPhone"
                         value={bookingForm.patientPhone}
                         onChange={handleInputChange}
                         className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-all"
                         placeholder="+91..."
                       />
                     </div>
                     <div>
                       <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Email</label>
                       <input 
                         type="email" 
                         name="patientEmail"
                         value={bookingForm.patientEmail}
                         onChange={handleInputChange}
                         className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-all"
                         placeholder="Optional"
                       />
                     </div>
                 </div>
             </div>

             <div className="pt-4 border-t border-slate-100 space-y-4">
                 <div>
                   <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Select Doctor</label>
                   <select 
                     required
                     name="dentistId"
                     value={bookingForm.dentistId}
                     onChange={handleInputChange}
                     className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none bg-white transition-all"
                   >
                     <option value="">Choose a specialist...</option>
                     {dentists.map(d => (
                       <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
                     ))}
                   </select>
                 </div>

                 <div>
                   <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Date</label>
                   <input 
                     required
                     type="date"
                     name="date"
                     value={bookingForm.date}
                     onChange={handleInputChange}
                     min={new Date().toISOString().split('T')[0]}
                     className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none bg-white transition-all"
                   />
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Available Slots</label>
                    {isSlotsLoading ? (
                      <div className="py-4 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
                         <Loader2 className="animate-spin" size={16} /> Checking availability...
                      </div>
                    ) : availableSlots.length > 0 ? (
                      <div className="grid grid-cols-3 gap-2">
                        {availableSlots.map(slot => (
                          <button
                            type="button"
                            key={slot.id}
                            onClick={() => setBookingForm(prev => ({ ...prev, slotId: slot.id }))}
                            className={`py-2 px-1 rounded-lg text-sm font-medium transition-all ${
                              bookingForm.slotId === slot.id 
                              ? 'bg-brand-600 text-white shadow-md' 
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            {slot.start_time.slice(0, 5)}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="py-4 text-center text-slate-400 text-sm bg-slate-50 rounded-xl border border-slate-100 border-dashed">
                         {bookingForm.dentistId ? 'No slots available for this date.' : 'Select a doctor and date first.'}
                      </div>
                    )}
                 </div>
                 
                 <div>
                   <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Reason for Visit</label>
                   <select 
                     name="reason"
                     value={bookingForm.reason}
                     onChange={handleInputChange}
                     className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none bg-white transition-all"
                   >
                     <option>General Consultation</option>
                     <option>Dental Pain</option>
                     <option>Cleaning / Scaling</option>
                     <option>Root Canal</option>
                     <option>Follow-up</option>
                   </select>
                 </div>
             </div>

             <button 
               type="submit" 
               disabled={!bookingForm.slotId || isProcessing}
               className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-4 flex items-center justify-center gap-2"
             >
               {isProcessing ? <Loader2 className="animate-spin" size={20} /> : 'Confirm Booking'}
             </button>
         </form>
      </div>
    </div>
  );
};
