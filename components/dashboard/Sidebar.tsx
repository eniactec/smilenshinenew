
import React from 'react';
import { LayoutDashboard, Calendar, Users, Settings, LogOut, UserCircle, MessageSquare, Image, Camera } from 'lucide-react';
import { UserRole } from '../../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  handleLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  userRole, 
  isSidebarOpen, 
  setIsSidebarOpen, 
  handleLogout 
}) => {
  
  const NavItem = ({ id, label, icon: Icon, roles }: { id: string, label: string, icon: any, roles: UserRole[] }) => {
    if (!roles.includes(userRole)) return null;
    return (
      <button 
        onClick={() => { setActiveTab(id); setIsSidebarOpen(false); }} 
        className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all ${
          activeTab === id ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/40' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
        }`}
      >
        <Icon size={20} className="mr-3" /> {label}
      </button>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white 
          transition-transform duration-300 ease-in-out shrink-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="h-full flex flex-col p-4">
          {/* Logo Section */}
          <div className="flex items-center gap-3 px-4 py-6 mb-6 shrink-0">
             <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-brand-500/50">S</div>
             <div>
               <h1 className="text-xl font-bold tracking-tight">Smile 'n' Shine</h1>
               <p className="text-xs text-slate-400 font-medium">Dental Care Centre</p>
             </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
            <NavItem id="overview" label="Overview" icon={LayoutDashboard} roles={['admin', 'doctor', 'patient']} />
            <NavItem id="appointments" label="Appointments" icon={Calendar} roles={['admin', 'doctor', 'patient']} />
            <NavItem id="patients" label="Patients" icon={Users} roles={['admin', 'doctor']} />
            <NavItem id="enquiries" label="Enquiries" icon={MessageSquare} roles={['admin', 'doctor']} />
            <NavItem id="profile" label="My Profile" icon={UserCircle} roles={['doctor']} />
            <NavItem id="gallery" label="Gallery" icon={Camera} roles={['admin']} />
            <NavItem id="content" label="Site Content" icon={Image} roles={['admin']} />
            <NavItem id="settings" label="Platform" icon={Settings} roles={['admin']} />
          </nav>

          {/* Footer Profile Section */}
          <div className="mt-auto pt-6 border-t border-slate-800 shrink-0">
            <div className="px-4 mb-4">
               <p className="text-xs text-slate-500 uppercase font-bold mb-1">Logged in as</p>
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                 <span className="text-sm font-medium capitalize text-slate-300">{userRole}</span>
               </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-all"
            >
              <LogOut size={20} className="mr-3" /> Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
