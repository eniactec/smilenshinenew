
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Menu, CalendarDays } from 'lucide-react';
import { DB_Appointment_Joined, DB_Enquiry, UserRole } from '../types';
import { useDashboard } from '../hooks/useDashboard';
import { supabase } from '../lib/supabase';

// Sub Components
import { Sidebar } from './dashboard/Sidebar';
import { Stats } from './dashboard/Stats';
import { CalendarWidget } from './dashboard/CalendarWidget';
import { AppointmentsList } from './dashboard/AppointmentsList';
import { PatientsList } from './dashboard/PatientsList';
import { EnquiriesList } from './dashboard/EnquiriesList';
import { SettingsPanel } from './dashboard/SettingsPanel';
import { ContentManager } from './dashboard/ContentManager';
import { GalleryManager } from './dashboard/GalleryManager';
import { BookingModal } from './dashboard/BookingModal';
import { EditAppointmentModal } from './dashboard/EditAppointmentModal';
import { DoctorProfileSettings } from './dashboard/DoctorProfileSettings';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState<UserRole>('patient');
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<DB_Appointment_Joined | null>(null);
  const [bookingInitialData, setBookingInitialData] = useState<any>(null); // For converting enquiries
  
  // State to track which enquiry is currently being converted
  const [convertingEnquiry, setConvertingEnquiry] = useState<DB_Enquiry | null>(null);
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Load Logic Hook
  const {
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
    refreshData
  } = useDashboard(userRole);

  useEffect(() => {
    const role = localStorage.getItem('user_role') as UserRole;
    if (!role) {
      navigate('/login');
      return;
    }
    setUserRole(role);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_id');
    localStorage.removeItem('guest_mobile');
    localStorage.removeItem('guest_booking_id');
    navigate('/login');
  };

  const handleEditClick = (appointment: DB_Appointment_Joined) => {
    setSelectedAppointment(appointment);
    setIsEditModalOpen(true);
  };

  // Convert Enquiry to Appointment
  const handleConvertEnquiry = (enquiry: DB_Enquiry) => {
      setConvertingEnquiry(enquiry);
      setBookingInitialData({
          name: enquiry.name,
          phone: enquiry.phone,
          email: enquiry.email,
          reason: 'Consultation from Enquiry'
      });
      setIsModalOpen(true);
  };

  const handleCloseBookingModal = () => {
      setIsModalOpen(false);
      setBookingInitialData(null); // Reset
      setConvertingEnquiry(null);
  };

  const handleBookAppointment = async (formData: any) => {
      await bookAppointment(formData);
      
      // If we are converting an enquiry, update its status
      if (convertingEnquiry) {
          await supabase.from('enquiries').update({ status: 'converted' }).eq('id', convertingEnquiry.id);
          setConvertingEnquiry(null);
          await refreshData();
      }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 font-sans text-slate-900">
      
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        userRole={userRole} 
        isSidebarOpen={isSidebarOpen} 
        setIsSidebarOpen={setIsSidebarOpen} 
        handleLogout={handleLogout} 
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shrink-0">
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg lg:hidden"
              >
                <Menu size={24} />
              </button>
              <h2 className="text-lg font-bold text-slate-800 capitalize flex items-center gap-2">
                 {activeTab === 'content' ? 'Site Content' : (activeTab === 'gallery' ? 'Gallery Manager' : (activeTab === 'settings' ? 'Platform Settings' : (activeTab === 'profile' ? 'My Profile' : activeTab)))}
              </h2>
            </div>
            
            <div className="flex items-center gap-4">
               <div className="hidden md:flex relative">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                   <input 
                      type="text" 
                      placeholder="Search records..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none w-64 transition-all" 
                   />
               </div>
               <button className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-full transition-all relative">
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
               </button>
               <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center text-brand-700 font-bold border border-brand-200">
                  {userRole.charAt(0).toUpperCase()}
               </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 scroll-smooth">
            <div className="max-w-6xl mx-auto space-y-6 pb-10">
                
                {activeTab === 'overview' && (
                  <div className="space-y-6 animate-fade-in">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                              <h1 className="text-2xl font-bold text-slate-900">Welcome Back!</h1>
                              <p className="text-slate-500">Here's what's happening at your clinic today.</p>
                          </div>
                          <p className="text-sm font-medium text-slate-500 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm flex items-center gap-2">
                              <CalendarDays size={16} className="text-brand-500" />
                              {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                          </p>
                      </div>

                      <Stats appointments={appointments} patients={patients} userRole={userRole} />

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                          <div className="lg:col-span-2 space-y-6">
                              <AppointmentsList 
                                appointments={appointments} 
                                userRole={userRole} 
                                searchTerm={searchTerm} 
                                isLoading={isLoading} 
                                limit={5} 
                                defaultFilter="today"
                                onNewBooking={() => setIsModalOpen(true)}
                                onEditBooking={handleEditClick}
                                setActiveTab={setActiveTab}
                              />
                          </div>
                          <div className="lg:col-span-1">
                              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 h-full">
                                  <h3 className="font-bold text-lg mb-4">Calendar</h3>
                                  <CalendarWidget appointments={appointments} userRole={userRole} />
                              </div>
                          </div>
                      </div>
                  </div>
                )}

                {activeTab === 'appointments' && (
                   <div className="space-y-6 animate-fade-in">
                       <AppointmentsList 
                          appointments={appointments} 
                          userRole={userRole} 
                          searchTerm={searchTerm} 
                          isLoading={isLoading}
                          defaultFilter="today"
                          onNewBooking={() => setIsModalOpen(true)}
                          onEditBooking={handleEditClick}
                       />
                   </div>
                )}

                {activeTab === 'patients' && (
                   <div className="space-y-6 animate-fade-in">
                       <PatientsList patients={patients} userRole={userRole} searchTerm={searchTerm} />
                   </div>
                )}

                {activeTab === 'enquiries' && (
                   <div className="space-y-6 animate-fade-in">
                       <EnquiriesList 
                          enquiries={enquiries}
                          onConvert={handleConvertEnquiry}
                          refreshData={refreshData}
                       />
                   </div>
                )}

                {activeTab === 'gallery' && (
                   <div className="space-y-6 animate-fade-in">
                       <GalleryManager />
                   </div>
                )}

                {activeTab === 'content' && (
                   <div className="space-y-6 animate-fade-in">
                       <ContentManager />
                   </div>
                )}

                {activeTab === 'settings' && (
                   <div className="space-y-6 animate-fade-in">
                       <SettingsPanel dentists={dentists} refreshDentists={fetchDentists} />
                   </div>
                )}

                {activeTab === 'profile' && (
                   <div className="space-y-6 animate-fade-in">
                       <DoctorProfileSettings />
                   </div>
                )}
            </div>
        </div>
      </main>

      {/* Book New Modal */}
      <BookingModal 
        isOpen={isModalOpen}
        onClose={handleCloseBookingModal}
        dentists={dentists}
        onBook={handleBookAppointment}
        fetchSlots={fetchSlots}
        availableSlots={availableSlots}
        isSlotsLoading={isSlotsLoading}
        initialData={bookingInitialData}
      />

      {/* Edit Appointment Modal */}
      <EditAppointmentModal 
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        appointment={selectedAppointment}
        dentists={dentists}
        onUpdate={updateAppointment}
        fetchSlots={fetchSlots}
        availableSlots={availableSlots}
        isSlotsLoading={isSlotsLoading}
      />
    </div>
  );
};
