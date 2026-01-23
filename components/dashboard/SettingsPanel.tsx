
import React, { useState, useRef, useEffect } from 'react';
import { Trash2, Edit2, Save, Eye, EyeOff, Loader2, UserPlus, Mail, Phone, Stethoscope, Link as LinkIcon, Award, FileText, Image, UploadCloud, X, Check, Copy, ShieldAlert, Globe, Palette, Layout } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { DB_Dentist, SiteSettings } from '../../types';

interface SettingsPanelProps {
  dentists: DB_Dentist[];
  refreshDentists: () => Promise<void>;
}

// Modernized Toast Component
const Toast = ({ message, type, onClose }: { message: string, type: 'success' | 'error', onClose: () => void }) => (
  <div className={`fixed bottom-6 right-6 z-50 animate-slide-up flex items-start gap-4 px-6 py-5 rounded-2xl shadow-2xl border backdrop-blur-xl max-w-md transition-all ${
    type === 'success' 
      ? 'bg-emerald-50/95 border-emerald-100 text-emerald-900' 
      : 'bg-white/95 border-red-100 text-slate-800'
  }`}>
    <div className={`mt-0.5 p-2.5 rounded-xl shrink-0 shadow-sm ${type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
        {type === 'success' ? <Check size={20} strokeWidth={3} /> : <ShieldAlert size={20} strokeWidth={2.5} />}
    </div>
    <div className="flex-1">
        <h4 className={`font-bold text-sm mb-1 ${type === 'success' ? 'text-emerald-900' : 'text-red-600'}`}>
            {type === 'success' ? 'Success' : 'Action Required'}
        </h4>
        <p className="text-sm leading-relaxed font-medium opacity-90 text-slate-600">{message}</p>
    </div>
    <button onClick={onClose} className="hover:bg-slate-100 p-2 rounded-lg transition-colors text-slate-400 hover:text-slate-600"><X size={16} /></button>
  </div>
);

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ dentists, refreshDentists }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'staff'>('general');
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), type === 'success' ? 4000 : 8000);
  };

  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in flex flex-col min-h-[600px]">
        {/* Header with Tabs */}
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div>
                 <h3 className="font-bold text-lg text-slate-900">Platform Settings</h3>
                 <p className="text-sm text-slate-500">Manage site identity and medical staff.</p>
              </div>
              
              <div className="flex bg-slate-200/50 p-1 rounded-xl">
                  <button 
                    onClick={() => setActiveTab('general')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'general' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    <Globe size={16} /> General
                  </button>
                  <button 
                    onClick={() => setActiveTab('staff')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'staff' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    <UserPlus size={16} /> Staff
                  </button>
              </div>
           </div>
        </div>

        <div className="p-6 flex-1 bg-slate-50/30">
           {activeTab === 'general' ? (
             <GeneralSettings showToast={showToast} />
           ) : (
             <StaffSettings dentists={dentists} refreshDentists={refreshDentists} showToast={showToast} />
           )}
        </div>
      </div>
    </>
  );
};

// --- General Settings Component ---

const GeneralSettings: React.FC<{ showToast: (msg: string, type: 'success' | 'error') => void }> = ({ showToast }) => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>({
    id: 1,
    site_title: "Smile 'n' Shine",
    site_tagline: 'DENTAL CARE CENTRE',
    logo_url: '',
    favicon_url: '',
    logo_width: 40,
    logo_height: 40,
    show_site_identity: true,
    show_branding_assets: true
  });

  // Load Settings
  useEffect(() => {
    const loadSettings = async () => {
        setLoading(true);
        const { data } = await supabase.from('site_settings').select('*').eq('id', 1).single();
        if (data) setSettings(data);
        setLoading(false);
    };
    loadSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
      e.preventDefault();
      setSaving(true);
      try {
          const { error } = await supabase.from('site_settings').upsert(settings);
          if (error) throw error;
          showToast('Site settings updated! Refresh the page to see changes.', 'success');
      } catch (err: any) {
          showToast(err.message, 'error');
      } finally {
          setSaving(false);
      }
  };

  const handleImageUpload = async (file: File, field: 'logo_url' | 'favicon_url') => {
      try {
          setSaving(true);
          const fileExt = file.name.split('.').pop();
          const fileName = `site-assets/${field}_${Date.now()}.${fileExt}`;
          
          const { error: uploadError } = await supabase.storage.from('images').upload(fileName, file);
          if (uploadError) throw uploadError;

          const { data } = supabase.storage.from('images').getPublicUrl(fileName);
          
          setSettings(prev => ({ ...prev, [field]: data.publicUrl }));
          showToast('Image uploaded. Don\'t forget to save.', 'success');
      } catch (err: any) {
          showToast('Upload failed: ' + err.message, 'error');
      } finally {
          setSaving(false);
      }
  };

  if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-slate-400" /></div>;

  return (
      <form onSubmit={handleSave} className="max-w-3xl mx-auto space-y-8">
          
          {/* Branding Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                  <h4 className="font-bold text-slate-900 flex items-center gap-2">
                      <Layout className="text-brand-600" size={20} /> Site Identity
                  </h4>
                  <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                          type="checkbox" 
                          checked={settings.show_site_identity}
                          onChange={e => setSettings({...settings, show_site_identity: e.target.checked})}
                          className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
                      <span className="ml-3 text-sm font-medium text-slate-700">{settings.show_site_identity ? 'Enabled' : 'Disabled'}</span>
                  </label>
              </div>
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-opacity ${!settings.show_site_identity ? 'opacity-50 pointer-events-none' : ''}`}>
                  <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Site Title</label>
                      <input 
                          type="text" 
                          value={settings.site_title}
                          onChange={e => setSettings({...settings, site_title: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                          placeholder="e.g. Smile 'n' Shine"
                      />
                  </div>
                  <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Tagline</label>
                      <input 
                          type="text" 
                          value={settings.site_tagline}
                          onChange={e => setSettings({...settings, site_tagline: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                          placeholder="e.g. DENTAL CARE CENTRE"
                      />
                  </div>
              </div>
          </div>

          {/* Logo & Favicon */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                  <h4 className="font-bold text-slate-900 flex items-center gap-2">
                      <Palette className="text-brand-600" size={20} /> Branding Assets
                  </h4>
                  <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                          type="checkbox" 
                          checked={settings.show_branding_assets}
                          onChange={e => setSettings({...settings, show_branding_assets: e.target.checked})}
                          className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
                      <span className="ml-3 text-sm font-medium text-slate-700">{settings.show_branding_assets ? 'Enabled' : 'Disabled'}</span>
                  </label>
              </div>
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 transition-opacity ${!settings.show_branding_assets ? 'opacity-50 pointer-events-none' : ''}`}>
                  {/* Logo */}
                  <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Navbar Logo</label>
                      <div className="flex items-start gap-4">
                          <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 overflow-hidden shrink-0">
                              {settings.logo_url ? (
                                  <img src={settings.logo_url} alt="Logo" className="w-full h-full object-contain" />
                              ) : (
                                  <Image className="text-slate-400" />
                              )}
                          </div>
                          <div className="flex-1 space-y-3">
                              <input 
                                type="file" 
                                accept="image/*" 
                                id="logo-upload" 
                                className="hidden" 
                                onChange={e => e.target.files?.[0] && handleImageUpload(e.target.files[0], 'logo_url')}
                              />
                              <label 
                                htmlFor="logo-upload"
                                className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 cursor-pointer hover:bg-slate-50 transition-colors"
                              >
                                  <UploadCloud size={14} /> Upload New
                              </label>
                              <input 
                                  type="text" 
                                  value={settings.logo_url || ''}
                                  onChange={e => setSettings({...settings, logo_url: e.target.value})}
                                  placeholder="Or paste URL..."
                                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs outline-none"
                              />
                          </div>
                      </div>
                      
                      <div className="mt-4 grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Width (px)</label>
                              <input 
                                  type="number" 
                                  value={settings.logo_width}
                                  onChange={e => setSettings({...settings, logo_width: parseInt(e.target.value) || 40})}
                                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm outline-none"
                              />
                          </div>
                          <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Height (px)</label>
                              <input 
                                  type="number" 
                                  value={settings.logo_height}
                                  onChange={e => setSettings({...settings, logo_height: parseInt(e.target.value) || 40})}
                                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm outline-none"
                              />
                          </div>
                      </div>
                  </div>

                  {/* Favicon */}
                  <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Favicon</label>
                      <div className="flex items-start gap-4">
                          <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 overflow-hidden shrink-0">
                              {settings.favicon_url ? (
                                  <img src={settings.favicon_url} alt="Favicon" className="w-10 h-10 object-contain" />
                              ) : (
                                  <Globe className="text-slate-400" />
                              )}
                          </div>
                          <div className="flex-1 space-y-3">
                              <input 
                                type="file" 
                                accept="image/*" 
                                id="fav-upload" 
                                className="hidden" 
                                onChange={e => e.target.files?.[0] && handleImageUpload(e.target.files[0], 'favicon_url')}
                              />
                              <label 
                                htmlFor="fav-upload"
                                className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 cursor-pointer hover:bg-slate-50 transition-colors"
                              >
                                  <UploadCloud size={14} /> Upload New
                              </label>
                              <input 
                                  type="text" 
                                  value={settings.favicon_url || ''}
                                  onChange={e => setSettings({...settings, favicon_url: e.target.value})}
                                  placeholder="Or paste URL..."
                                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs outline-none"
                              />
                          </div>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-2">Recommended: 32x32px or 64x64px PNG/ICO.</p>
                  </div>
              </div>
          </div>

          <div className="flex justify-end pt-4">
              <button 
                type="submit" 
                disabled={saving}
                className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95 flex items-center gap-2 disabled:opacity-50"
              >
                {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} Save Configuration
              </button>
          </div>
      </form>
  );
};

// --- Staff Settings Component (Refactored from previous SettingsPanel) ---

const StaffSettings: React.FC<{ dentists: DB_Dentist[], refreshDentists: () => Promise<void>, showToast: (m: string, t: 'success' | 'error') => void }> = ({ dentists, refreshDentists, showToast }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<{
    name: string;
    specialization: string;
    email: string;
    phone: string;
    employment_type: 'regular' | 'visiting' | 'guest';
    is_visible: boolean;
    available_days: number[];
    bio: string;
    image_url: string;
    credentials: string[];
    tagInput: string;
  }>({
    name: '',
    specialization: '',
    email: '',
    phone: '',
    employment_type: 'regular',
    is_visible: true,
    available_days: [1, 2, 3, 4, 5, 6],
    bio: '',
    image_url: '',
    credentials: [],
    tagInput: ''
  });

  const resetDoctorForm = () => {
    setEditingId(null);
    setFormData({
      name: '',
      specialization: '',
      email: '',
      phone: '',
      employment_type: 'regular',
      is_visible: true,
      available_days: [1, 2, 3, 4, 5, 6],
      bio: '',
      image_url: '',
      credentials: [],
      tagInput: ''
    });
  };

  const handleEdit = (dentist: DB_Dentist) => {
    setEditingId(dentist.id);
    setFormData({
      name: dentist.name,
      specialization: dentist.specialization,
      email: dentist.email || '',
      phone: dentist.phone || '',
      employment_type: dentist.employment_type || 'regular',
      is_visible: dentist.is_visible ?? true,
      available_days: dentist.available_days || [],
      bio: dentist.bio || '',
      image_url: dentist.image_url || '',
      credentials: dentist.credentials || [],
      tagInput: ''
    });
  };

  const handleSaveDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = {
        name: formData.name,
        specialization: formData.specialization,
        email: formData.email || null,
        phone: formData.phone || null,
        employment_type: formData.employment_type,
        is_visible: formData.is_visible,
        available_days: formData.available_days,
        bio: formData.bio || null,
        image_url: formData.image_url || null,
        credentials: formData.credentials
      };

      if (editingId && editingId !== 'new') {
        const { error } = await supabase.from('dentists').update(payload).eq('id', editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('dentists').insert([payload]);
        if (error) throw error;
      }

      await refreshDentists();
      resetDoctorForm();
      showToast('Staff member saved successfully.', 'success');
    } catch (err: any) {
      showToast('Error saving: ' + err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteDoctor = async (id: string) => {
        if (!confirm('Are you sure you want to remove this specialist? This cannot be undone.')) return;
        setIsDeleting(id);
        try {
            const { count: appointmentCount, error: checkError } = await supabase
                .from('appointments')
                .select('id', { count: 'exact', head: true })
                .eq('dentist_id', id);

            if (checkError) throw checkError;

            if (appointmentCount && appointmentCount > 0) {
                showToast(`Cannot delete: Specialist has ${appointmentCount} appointment(s). Disable visibility instead.`, 'error');
                return;
            }

            await supabase.from('availability_slots').delete().eq('dentist_id', id);
            const { error: deleteError } = await supabase.from('dentists').delete().eq('id', id);
            if (deleteError) throw deleteError;

            await refreshDentists();
            if (editingId === id) resetDoctorForm();
            showToast('Staff member removed.', 'success');
        } catch (err: any) {
             showToast(err.message, 'error');
        } finally {
            setIsDeleting(null);
        }
  };

  // Image Upload Logic reused from previous implementation
  const handleUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) return showToast('Please upload an image file.', 'error');
    setIsUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `staff-photos/${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
      const { error } = await supabase.storage.from('images').upload(fileName, file);
      if (error) throw error;
      const { data } = supabase.storage.from('images').getPublicUrl(fileName);
      setFormData(prev => ({ ...prev, image_url: data.publicUrl }));
      showToast('Photo uploaded.', 'success');
    } catch (error: any) {
      showToast(error.message, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  // Tag Handling
  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = formData.tagInput.trim();
      if (val && !formData.credentials.includes(val)) {
        setFormData(prev => ({ ...prev, credentials: [...prev.credentials, val], tagInput: '' }));
      }
    } else if (e.key === 'Backspace' && !formData.tagInput && formData.credentials.length > 0) {
      setFormData(prev => ({ ...prev, credentials: prev.credentials.slice(0, -1) }));
    }
  };

  const getInviteLink = (email: string, name: string) => {
      return `${window.location.origin + window.location.pathname}#/register?type=staff&email=${encodeURIComponent(email)}&name=${encodeURIComponent(name)}`;
  };

  return (
    <div className="space-y-6">
        {!editingId && (
            <div className="flex justify-end mb-4">
                <button 
                  onClick={() => setEditingId('new')}
                  className="bg-brand-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20"
                >
                  <UserPlus size={18} /> Add Specialist
                </button>
            </div>
        )}

        {editingId ? (
           <form onSubmit={handleSaveDoctor} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <h4 className="font-bold text-slate-900 text-lg">{editingId === 'new' ? 'New Specialist' : 'Edit Specialist'}</h4>
                  <button type="button" onClick={resetDoctorForm} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-4 space-y-4">
                      <div 
                          className={`relative w-full aspect-[3/4] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors ${isDragging ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:bg-slate-50'}`}
                          onClick={() => fileInputRef.current?.click()}
                          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                          onDragLeave={() => setIsDragging(false)}
                          onDrop={(e) => { e.preventDefault(); setIsDragging(false); if(e.dataTransfer.files[0]) handleUpload(e.dataTransfer.files[0]); }}
                      >
                          {formData.image_url ? (
                              <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover rounded-xl" />
                          ) : (
                              <div className="text-center p-4">
                                  <Image className="mx-auto text-slate-300 mb-2" size={32} />
                                  <p className="text-xs text-slate-500 font-bold">Upload Photo</p>
                              </div>
                          )}
                          {isUploading && <div className="absolute inset-0 bg-white/80 flex items-center justify-center"><Loader2 className="animate-spin text-brand-600"/></div>}
                          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} />
                      </div>
                      <input 
                          type="text" 
                          value={formData.image_url} 
                          onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                          placeholder="Or Image URL"
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                      />
                  </div>

                  <div className="md:col-span-8 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Name</label>
                              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Dr. Name" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Specialization</label>
                              <input required type="text" value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="e.g. Orthodontist" />
                          </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
                              <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="email@clinic.com" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone</label>
                              <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="+91..." />
                          </div>
                      </div>

                      <div className="flex gap-4">
                          <div className="flex-1">
                              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Type</label>
                              <select value={formData.employment_type} onChange={e => setFormData({...formData, employment_type: e.target.value as any})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white">
                                  <option value="regular">Regular</option>
                                  <option value="visiting">Visiting</option>
                                  <option value="guest">Guest</option>
                              </select>
                          </div>
                          <div className="flex items-end pb-2">
                              <label className="flex items-center gap-2 cursor-pointer">
                                  <input type="checkbox" checked={formData.is_visible} onChange={e => setFormData({...formData, is_visible: e.target.checked})} className="w-4 h-4 text-brand-600 rounded" />
                                  <span className="text-sm font-medium text-slate-700">Publicly Visible</span>
                              </label>
                          </div>
                      </div>

                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Credentials (Press Enter)</label>
                          <div className="flex flex-wrap gap-2 p-2 border border-slate-200 rounded-lg bg-white min-h-[42px]">
                              {formData.credentials.map((tag, i) => (
                                  <span key={i} className="bg-brand-50 text-brand-700 px-2 py-0.5 rounded text-xs flex items-center gap-1">
                                      {tag} <button type="button" onClick={() => setFormData(p => ({...p, credentials: p.credentials.filter(t => t !== tag)}))}><X size={10}/></button>
                                  </span>
                              ))}
                              <input type="text" value={formData.tagInput} onChange={e => setFormData({...formData, tagInput: e.target.value})} onKeyDown={handleTagKeyDown} className="outline-none text-sm flex-1 min-w-[60px]" placeholder={formData.credentials.length ? "" : "BDS..."} />
                          </div>
                      </div>

                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Bio</label>
                          <textarea rows={3} value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Professional summary..."></textarea>
                      </div>

                      <div className="flex justify-end gap-3 pt-4 border-t border-slate-50">
                          <button type="button" onClick={resetDoctorForm} className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
                          <button type="submit" disabled={isLoading} className="bg-brand-600 text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-brand-700 flex items-center gap-2">
                              {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />} Save
                          </button>
                      </div>
                  </div>
              </div>
           </form>
        ) : (
           <div className="grid grid-cols-1 gap-4">
              {dentists.map(dentist => (
                  <div key={dentist.id} className="p-4 bg-white rounded-xl border border-slate-100 flex flex-col md:flex-row items-center justify-between hover:shadow-md transition-all">
                      <div className="flex items-center gap-4 w-full md:w-auto">
                          <div className="w-12 h-12 bg-slate-100 rounded-full overflow-hidden shrink-0">
                              {dentist.image_url ? <img src={dentist.image_url} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center font-bold text-slate-400">{dentist.name[0]}</div>}
                          </div>
                          <div>
                              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                  {dentist.name}
                                  {!dentist.is_visible && <EyeOff size={14} className="text-slate-400"/>}
                              </h4>
                              <p className="text-xs text-slate-500">{dentist.specialization}</p>
                          </div>
                      </div>
                      <div className="flex items-center gap-2 mt-4 md:mt-0 w-full md:w-auto justify-end">
                          {dentist.email && (
                              <button onClick={() => { navigator.clipboard.writeText(getInviteLink(dentist.email!, dentist.name)); showToast('Copied invite link', 'success'); }} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg" title="Copy Invite">
                                  <Copy size={18} />
                              </button>
                          )}
                          <button onClick={() => handleEdit(dentist)} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg"><Edit2 size={18} /></button>
                          <button onClick={() => handleDeleteDoctor(dentist.id)} disabled={isDeleting === dentist.id} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
                              {isDeleting === dentist.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                          </button>
                      </div>
                  </div>
              ))}
              {dentists.length === 0 && <div className="text-center py-10 text-slate-400">No specialists found.</div>}
           </div>
        )}
    </div>
  );
};