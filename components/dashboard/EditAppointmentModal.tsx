
import React, { useState, useEffect } from 'react';
import { X, Loader2, Save } from 'lucide-react';
import { DB_Dentist, DB_Slot, DB_Appointment_Joined } from '../../types';
import { sendEmail } from '../../lib/brevo';

interface EditAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: DB_Appointment_Joined | null;
  dentists: DB_Dentist[];
  onUpdate: (id: string, oldSlotId: string | undefined, newData: any) => Promise<void>;
  fetchSlots: (dentistId: string, date: string) => Promise<string | null>;
  availableSlots: DB_Slot[];
  isSlotsLoading: boolean;
}

export const EditAppointmentModal: React.FC<EditAppointmentModalProps> = ({
  isOpen,
  onClose,
  appointment,
  dentists,
  onUpdate,
  fetchSlots,
  availableSlots,
  isSlotsLoading
}) => {
  const [formData, setFormData] = useState({
    dentistId: '',
    date: '',
    slotId: '',
    reason: '',
    status: 'booked'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (appointment && isOpen) {
      const slotDate = appointment.availability_slots?.slot_date || new Date().toISOString().split('T')[0];
      setFormData({
        dentistId: appointment.dentist_id,
        date: slotDate,
        slotId: (appointment.availability_slots as any)?.id || '',
        reason: appointment.reason,
        status: appointment.status
      });
      // Initial fetch for the appointment's existing date
      fetchSlots(appointment.dentist_id, slotDate);
    }
  }, [appointment, isOpen, fetchSlots]);

  // Fetch slots when user changes doctor or date
  useEffect(() => {
    if (isOpen && formData.dentistId && formData.date) {
        fetchSlots(formData.dentistId, formData.date);
    }
  }, [formData.dentistId, formData.date, fetchSlots, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'dentistId' || name === 'date') {
        setFormData(prev => ({ ...prev, [name]: value, slotId: '' }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appointment) return;
    
    const originalSlotId = (appointment.availability_slots as any)?.id;
    const isSameContext = 
        formData.dentistId === appointment.dentist_id && 
        formData.date === appointment.availability_slots?.slot_date;

    let finalSlotId = formData.slotId;

    if (isSameContext && !formData.slotId) {
        finalSlotId = originalSlotId;
    }

    if (!finalSlotId) {
      alert("Please select a time slot.");
      return;
    }

    setIsSubmitting(true);
    try {
        await onUpdate(appointment.id, originalSlotId, {
            dentistId: formData.dentistId,
            slotId: finalSlotId,
            reason: formData.reason,
            status: formData.status
        });

        // Email Notification
        if (appointment.patients?.email) {
            const statusChanged = formData.status !== appointment.status;
            const dateChanged = formData.date !== appointment.availability_slots?.slot_date;
            const timeChanged = finalSlotId !== originalSlotId;
            
            if (statusChanged || dateChanged || timeChanged) {
                const doctor = dentists.find(d => d.id === formData.dentistId);
                // Attempt to find start time for new slot if changed, else use existing
                const newSlot = availableSlots.find(s => s.id === finalSlotId);
                const timeStr = newSlot ? newSlot.start_time.substring(0, 5) : (appointment.availability_slots?.start_time.substring(0, 5));

                await sendEmail(
                    [{ email: appointment.patients.email, name: appointment.patients.name }],
                    `Appointment Update - ${formData.status.toUpperCase()}`,
                    `
                    <h2>Appointment Updated</h2>
                    <p>Dear ${appointment.patients.name},</p>
                    <p>Your appointment status has been updated.</p>
                    <p><strong>Status:</strong> ${formData.status.toUpperCase()}</p>
                    <p><strong>Doctor:</strong> ${doctor?.name}</p>
                    <p><strong>Date:</strong> ${formData.date}</p>
                    <p><strong>Time:</strong> ${timeStr}</p>
                    <br/>
                    <p>If you have questions, please contact us.</p>
                    `
                );
            }
        }

        alert("Appointment updated successfully!");
        onClose();
    } catch (err: any) {
        const message = err.message || JSON.stringify(err);
        alert(`Update failed: ${message}`);
    } finally {
        setIsSubmitting(false);
    }
  };

  if (!isOpen || !appointment) return null;

  const isOriginalContext = 
    formData.dentistId === appointment.dentist_id && 
    formData.date === appointment.availability_slots?.slot_date;

  const currentSlotTime = appointment.availability_slots?.start_time.slice(0, 5);
  const currentSlotId = (appointment.availability_slots as any)?.id;

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-scale-in">
         <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <div>
                <h3 className="text-xl font-bold text-slate-900">Edit Appointment</h3>
                <p className="text-xs text-slate-500 font-medium">Patient: {appointment.patients?.name}</p>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-200 rounded-full transition-all"><X size={20} /></button>
         </div>
         
         <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
             <div className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                     <div>
                       <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Status</label>
                       <select 
                         name="status"
                         value={formData.status}
                         onChange={handleInputChange}
                         className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none bg-white transition-all font-bold text-slate-700"
                       >
                         <option value="booked">Booked</option>
                         <option value="confirmed">Confirmed</option>
                         <option value="completed">Completed</option>
                         <option value="cancelled">Cancelled</option>
                       </select>
                     </div>
                     <div>
                       <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Date</label>
                       <input 
                         required
                         type="date"
                         name="date"
                         value={formData.date}
                         onChange={handleInputChange}
                         min={new Date().toISOString().split('T')[0]}
                         className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none bg-white transition-all"
                       />
                     </div>
                 </div>

                 <div>
                   <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Select Doctor</label>
                   <select 
                     required
                     name="dentistId"
                     value={formData.dentistId}
                     onChange={handleInputChange}
                     className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none bg-white transition-all"
                   >
                     {dentists.map(d => (
                       <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
                     ))}
                   </select>
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Time Slot</label>
                    {isSlotsLoading ? (
                      <div className="py-4 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
                         <Loader2 className="animate-spin" size={16} /> Checking availability...
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2">
                        {/* Always show current slot if we are on the original date/doc */}
                        {isOriginalContext && (
                            <button
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, slotId: currentSlotId }))}
                                className={`py-2 px-1 rounded-lg text-sm font-medium transition-all border ${
                                    (formData.slotId === currentSlotId || (!formData.slotId && isOriginalContext))
                                    ? 'bg-brand-600 text-white border-brand-600 shadow-md' 
                                    : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                }`}
                            >
                                {currentSlotTime} (Current)
                            </button>
                        )}

                        {availableSlots.length > 0 ? availableSlots.map(slot => (
                          <button
                            type="button"
                            key={slot.id}
                            onClick={() => setFormData(prev => ({ ...prev, slotId: slot.id }))}
                            className={`py-2 px-1 rounded-lg text-sm font-medium transition-all border ${
                              formData.slotId === slot.id 
                              ? 'bg-brand-600 text-white border-brand-600 shadow-md' 
                              : 'bg-slate-50 text-slate-700 border-slate-100 hover:bg-slate-100'
                            }`}
                          >
                            {slot.start_time.slice(0, 5)}
                          </button>
                        )) : (
                            !isOriginalContext && <div className="col-span-3 text-center text-xs text-slate-400 italic py-2">No other slots available.</div>
                        )}
                      </div>
                    )}
                 </div>
                 
                 <div>
                   <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Reason for Visit</label>
                   <select 
                     name="reason"
                     value={formData.reason}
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
               disabled={isSubmitting || (!formData.slotId && !isOriginalContext)}
               className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-4 flex items-center justify-center gap-2"
             >
               {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
               Save Changes
             </button>
         </form>
      </div>
    </div>
  );
};
