
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { 
  DB_Appointment_Joined, 
  DB_Dentist, 
  DB_Patient, 
  DB_Slot, 
  DB_Enquiry,
  UserRole 
} from '../types';

export const useDashboard = (userRole: UserRole) => {
  const [isLoading, setIsLoading] = useState(true);
  const [appointments, setAppointments] = useState<DB_Appointment_Joined[]>([]);
  const [patients, setPatients] = useState<DB_Patient[]>([]);
  const [dentists, setDentists] = useState<DB_Dentist[]>([]);
  const [enquiries, setEnquiries] = useState<DB_Enquiry[]>([]);
  
  // Slot & Booking State
  const [availableSlots, setAvailableSlots] = useState<DB_Slot[]>([]);
  const [isSlotsLoading, setIsSlotsLoading] = useState(false);

  const fetchAppointments = useCallback(async () => {
    let query = supabase
      .from('appointments')
      .select(`
        id,
        status,
        reason,
        dentist_id,
        dentists (name),
        patients (name, phone, email),
        availability_slots (id, slot_date, start_time)
      `);
      // We perform sorting client-side to handle the nested availability_slots relationship correctly
      // as simple Supabase sorting on foreign tables has limitations in the JS client.

    if (userRole === 'doctor') {
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) {
         const { data: dentistData } = await supabase
            .from('dentists')
            .select('id')
            .eq('email', user.email)
            .single();
         
         if (dentistData) {
            query = query.eq('dentist_id', dentistData.id);
         }
      }
    } else if (userRole === 'patient') {
      const bookingId = localStorage.getItem('guest_booking_id');
      if (bookingId) query = query.eq('id', bookingId);
    }

    const { data, error } = await query;
    if (error) {
        console.error('Error fetching appointments:', error);
    } else {
        // Sort by Date and Time Ascending (Schedule View)
        const sortedData = (data as any[]).sort((a, b) => {
            const dateA = a.availability_slots?.slot_date || '9999-99-99';
            const timeA = a.availability_slots?.start_time || '00:00:00';
            const dateB = b.availability_slots?.slot_date || '9999-99-99';
            const timeB = b.availability_slots?.start_time || '00:00:00';
            
            // Primary Sort: Date
            if (dateA !== dateB) return dateA.localeCompare(dateB);
            // Secondary Sort: Time
            return timeA.localeCompare(timeB);
        });
        setAppointments(sortedData);
    }
  }, [userRole]);

  const fetchPatients = useCallback(async () => {
    const { data, error } = await supabase
      .from('patients')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error('Error fetching patients:', error);
    else setPatients(data || []);
  }, []);

  const fetchDentists = useCallback(async () => {
    const { data, error } = await supabase
      .from('dentists')
      .select('*');

    if (error) console.error('Error fetching dentists:', error);
    else setDentists(data || []);
  }, []);

  const fetchEnquiries = useCallback(async () => {
    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error('Error fetching enquiries:', error);
    else setEnquiries(data || []);
  }, []);

  const fetchDashboardData = useCallback(async () => {
    setIsLoading(true);
    if (userRole === 'admin') {
      await Promise.all([fetchAppointments(), fetchPatients(), fetchDentists(), fetchEnquiries()]);
    } else if (userRole === 'doctor') {
      await Promise.all([fetchAppointments(), fetchPatients(), fetchDentists(), fetchEnquiries()]);
    } else if (userRole === 'patient') {
      await fetchAppointments();
    }
    setIsLoading(false);
  }, [userRole, fetchAppointments, fetchPatients, fetchDentists, fetchEnquiries]);

  // Initial load
  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Slot Logic with JIT generation and optional Look-Ahead
  const fetchSlots = useCallback(async (dentistId: string, date: string, findNextAvailable: boolean = false) => {
    setIsSlotsLoading(true);
    let foundDate = date;
    let finalSlots: DB_Slot[] = [];

    try {
      // If findNextAvailable is true, we try up to 7 days ahead
      const maxDays = findNextAvailable ? 7 : 1;

      for (let i = 0; i < maxDays; i++) {
          const targetDateObj = new Date(date);
          targetDateObj.setDate(targetDateObj.getDate() + i);
          const targetDate = targetDateObj.toISOString().split('T')[0];

          // 1. Attempt to fetch existing FREE slots
          let { data, error } = await supabase
            .from('availability_slots')
            .select('*')
            .eq('dentist_id', dentistId)
            .eq('slot_date', targetDate)
            .eq('is_booked', false)
            .order('start_time', { ascending: true });

          if (error) throw error;

          // 2. JIT Logic
          if (!data || data.length === 0) {
              // Check if ANY slots exist (even booked ones)
              const { count } = await supabase
                .from('availability_slots')
                .select('*', { count: 'exact', head: true })
                .eq('dentist_id', dentistId)
                .eq('slot_date', targetDate);

              // Only generate if absolutely no slots exist for this doctor on this date
              if (count === 0) {
                  const doctor = dentists.find(d => d.id === dentistId);
                  if (doctor) {
                      const dayOfWeek = new Date(targetDate + 'T12:00:00').getDay();
                      
                      let worksToday = false;
                      if (doctor.available_days && doctor.available_days.length > 0) {
                          worksToday = doctor.available_days.includes(dayOfWeek);
                      } else if (doctor.employment_type === 'visiting') {
                          worksToday = [1, 5].includes(dayOfWeek); // Mon, Fri
                      } else if (doctor.employment_type === 'regular') {
                          worksToday = dayOfWeek !== 0; // Mon-Sat
                      }

                      if (worksToday) {
                          await supabase.rpc('generate_slots', {
                              p_dentist_id: dentistId,
                              p_start_date: targetDate,
                              p_end_date: targetDate,
                              p_start_time: '09:00',
                              p_end_time: '17:00',
                              p_duration_minutes: 60,
                              p_weekdays: [dayOfWeek]
                          });

                          // Re-fetch after generation
                          const { data: refreshedData } = await supabase
                              .from('availability_slots')
                              .select('*')
                              .eq('dentist_id', dentistId)
                              .eq('slot_date', targetDate)
                              .eq('is_booked', false)
                              .order('start_time', { ascending: true });
                          
                          if (refreshedData) data = refreshedData;
                      }
                  }
              }
          }

          // If we found slots, break the loop
          if (data && data.length > 0) {
              finalSlots = data;
              foundDate = targetDate;
              break;
          }
      }
      
      setAvailableSlots(finalSlots);
      return foundDate; // Return the date where slots were found

    } catch (err) {
      console.error('Error fetching slots:', err);
      setAvailableSlots([]);
      return null;
    } finally {
      setIsSlotsLoading(false);
    }
  }, [dentists]);

  const bookAppointment = async (
    bookingForm: { patientName: string; patientPhone: string; patientEmail: string; dentistId: string; slotId: string; reason: string }
  ) => {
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

    const { error: bookingError } = await supabase.rpc('book_appointment', {
      p_dentist_id: bookingForm.dentistId,
      p_patient_id: patientData.id,
      p_slot_id: bookingForm.slotId,
      p_reason: bookingForm.reason
    });

    if (bookingError) throw bookingError;
    
    // Refresh data
    await fetchDashboardData();
  };

  const updateAppointment = async (
    appointmentId: string,
    oldSlotId: string | undefined,
    newData: { dentistId: string; slotId: string; reason: string; status: string }
  ) => {
    try {
      const { dentistId, slotId, reason, status } = newData;
      
      const updatePayload: any = {
        dentist_id: dentistId,
        reason: reason,
        status: status
      };
      
      const slotChanged = slotId && slotId !== oldSlotId;
      
      if (slotChanged) {
        // Changed to singular availability_slot_id
        updatePayload.availability_slot_id = slotId;
      }

      const { error: updateError } = await supabase
        .from('appointments')
        .update(updatePayload)
        .eq('id', appointmentId);

      if (updateError) throw updateError;

      // Handle Slot Swapping & Status Logic
      if (slotChanged) {
        // Free the old slot if it exists
        if (oldSlotId) {
            await supabase.from('availability_slots').update({ is_booked: false }).eq('id', oldSlotId);
        }
        // Book new slot if not cancelled
        if (status !== 'cancelled') {
            await supabase.from('availability_slots').update({ is_booked: true }).eq('id', slotId);
        }
      } else {
          // Slot didn't change, but status might have
          const targetSlot = slotId || oldSlotId;
          if (targetSlot) {
              if (status === 'cancelled') {
                  await supabase.from('availability_slots').update({ is_booked: false }).eq('id', targetSlot);
              } else {
                  // Ensure booked (re-confirming or changing from cancelled to booked)
                  await supabase.from('availability_slots').update({ is_booked: true }).eq('id', targetSlot);
              }
          }
      }

      await fetchDashboardData();
    } catch (err) {
      console.error("Error updating appointment:", err);
      throw err;
    }
  };

  return {
    isLoading,
    appointments,
    patients,
    dentists,
    enquiries,
    availableSlots,
    isSlotsLoading,
    fetchSlots,
    fetchDentists,
    bookAppointment,
    updateAppointment,
    refreshData: fetchDashboardData
  };
};
