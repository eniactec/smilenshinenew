
import React, { useState, useRef } from 'react';
import { Trash2, Edit2, Save, Eye, EyeOff, Loader2, UserPlus, Mail, Phone, Stethoscope, Link as LinkIcon, AlertTriangle, FileText, Award, Image, UploadCloud, X, Check, Copy, ShieldAlert } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { DB_Dentist } from '../../types';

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
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  
  // Upload State
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Form State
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

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    // Auto-dismiss success messages quickly, keep errors longer
    setTimeout(() => setToast(null), type === 'success' ? 4000 : 8000);
  };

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
      is_visible: dentist.is_visible,
      available_days: dentist.available_days || [],
      bio: dentist.bio || '',
      image_url: dentist.image_url || '',
      credentials: dentist.credentials || [],
      tagInput: ''
    });
  };

  // --- Tag Input Handlers ---
  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = formData.tagInput.trim();
      if (val && !formData.credentials.includes(val)) {
        setFormData(prev => ({
          ...prev,
          credentials: [...prev.credentials, val],
          tagInput: ''
        }));
      }
    } else if (e.key === 'Backspace' && !formData.tagInput && formData.credentials.length > 0) {
      setFormData(prev => ({
        ...prev,
        credentials: prev.credentials.slice(0, -1)
      }));
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      credentials: prev.credentials.filter(tag => tag !== tagToRemove)
    }));
  };

  // --- Image Upload Handlers ---

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleUpload(e.target.files[0]);
    }
  };

  const handleUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('Please upload an image file (PNG, JPG, etc).', 'error');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
        showToast('File size too large. Max 5MB.', 'error');
        return;
    }

    setIsUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `staff-photos/${fileName}`;
      const bucketName = 'images'; 

      // Attempt upload to 'images' bucket
      const { error } = await supabase.storage
        .from(bucketName)
        .upload(filePath, file, { upsert: true });

      if (error) {
          // Check for "Bucket not found" or 404
          if (error.message.includes('Bucket not found') || (error as any).statusCode === '404') {
              throw new Error(`Storage not configured. Please run the 'storage.sql' script in your Supabase SQL Editor.`);
          }
          throw error;
      }

      // Get URL
      const { data } = supabase.storage
        .from(bucketName)
        .getPublicUrl(filePath);

      setFormData(prev => ({ ...prev, image_url: data.publicUrl }));
      showToast('Image uploaded successfully!', 'success');

    } catch (error: any) {
      console.error('Upload error:', error);
      const msg = error.message.includes('row-level security') 
        ? "Permission denied. Please run the 'storage.sql' script in Supabase." 
        : (error.message || 'Failed to upload image.');
        
      showToast(msg, 'error');
    } finally {
      setIsUploading(false);
      // Reset input so same file can be selected again if needed
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // --- End Image Upload Handlers ---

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
            // STEP 1: Strict Check for Appointments
            const { count: appointmentCount, error: checkError } = await supabase
                .from('appointments')
                .select('id', { count: 'exact', head: true })
                .eq('dentist_id', id);

            if (checkError) throw checkError;

            if (appointmentCount && appointmentCount > 0) {
                showToast(`Cannot delete: Specialist has ${appointmentCount} appointment(s). Disable visibility instead.`, 'error');
                return;
            }

            // STEP 2: Clean up Slots
            const { error: slotError } = await supabase.from('availability_slots').delete().eq('dentist_id', id);
            if (slotError) throw new Error('Could not clear schedule slots.');

            // STEP 3: Delete the Dentist
            const { error: deleteError } = await supabase.from('dentists').delete().eq('id', id);
            if (deleteError) throw deleteError;

            await refreshDentists();
            if (editingId === id) resetDoctorForm();
            showToast('Staff member removed.', 'success');
        } catch (err: any) {
             console.error('Delete failed:', err);
             showToast(err.message, 'error');
        } finally {
            setIsDeleting(null);
        }
  };
  
  const getInviteLink = (email: string, name: string) => {
      const baseUrl = window.location.origin + window.location.pathname;
      return `${baseUrl}#/register?type=staff&email=${encodeURIComponent(email)}&name=${encodeURIComponent(name)}`;
  };

  return (
    <>
    {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50/50 gap-4">
         <div>
            <h3 className="font-bold text-lg text-slate-900">Staff Management</h3>
            <p className="text-sm text-slate-500">Manage doctors, set visibility, and configure profiles.</p>
         </div>
         {!editingId && (
            <button 
              onClick={() => setEditingId('new')}
              className="bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10 active:scale-95"
            >
              <UserPlus size={18} /> Add Specialist
            </button>
         )}
      </div>

      <div className="p-6">
        {editingId ? (
           <form onSubmit={handleSaveDoctor} className="max-w-4xl mx-auto space-y-6">
              <div className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-100">
                  <div className="flex items-center justify-between mb-8 border-b border-slate-200 pb-4">
                      <h4 className="font-bold text-slate-900 flex items-center gap-3 text-lg">
                        {editingId === 'new' ? <UserPlus size={24} className="text-brand-600"/> : <Edit2 size={24} className="text-brand-600"/>}
                        {editingId === 'new' ? 'New Specialist Profile' : 'Edit Specialist Profile'}
                      </h4>
                      <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide ${formData.is_visible ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                              {formData.is_visible ? 'Visible Publicly' : 'Hidden'}
                          </span>
                      </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                      
                      {/* Left Column: Image Upload */}
                      <div className="md:col-span-4 order-1">
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Profile Photo</label>
                          <div 
                              className={`relative group w-full aspect-[3/4] rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-white shadow-sm ${
                                  isDragging ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:border-brand-400 hover:bg-slate-50'
                              }`}
                              onDragEnter={handleDrag}
                              onDragLeave={handleDrag}
                              onDragOver={handleDrag}
                              onDrop={handleDrop}
                              onClick={() => fileInputRef.current?.click()}
                          >
                              {formData.image_url ? (
                                  <>
                                      <img src={formData.image_url} alt="Profile" className="w-full h-full object-cover" />
                                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                                          <div className="text-white font-bold flex flex-col items-center gap-2">
                                              <UploadCloud size={28} />
                                              <span className="text-xs">Change Photo</span>
                                          </div>
                                      </div>
                                      <button 
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setFormData(prev => ({ ...prev, image_url: '' }));
                                        }}
                                        className="absolute top-3 right-3 bg-white/90 hover:bg-red-50 text-slate-400 hover:text-red-500 p-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all z-10"
                                        title="Remove Image"
                                      >
                                          <X size={14} />
                                      </button>
                                  </>
                              ) : (
                                  <div className="text-center p-6">
                                      <div className="w-14 h-14 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-50 group-hover:text-brand-500 transition-colors">
                                          <Image size={28} />
                                      </div>
                                      <p className="text-sm font-bold text-slate-600 mb-1">Upload Photo</p>
                                      <p className="text-xs text-slate-400">Drag & drop or click</p>
                                  </div>
                              )}
                              
                              {isUploading && (
                                  <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center z-20">
                                      <div className="text-center">
                                          <Loader2 className="animate-spin text-brand-600 mx-auto mb-2" size={32} />
                                          <p className="text-xs font-bold text-slate-600">Uploading...</p>
                                      </div>
                                  </div>
                              )}
                              
                              <input 
                                  ref={fileInputRef}
                                  type="file" 
                                  className="hidden" 
                                  accept="image/*"
                                  onChange={handleFileSelect}
                              />
                          </div>
                          
                          <div className="mt-4">
                              <label className="text-[10px] text-slate-400 font-bold uppercase mb-2 block flex items-center gap-1"><LinkIcon size={10} /> Or paste URL</label>
                              <input 
                                  type="text" 
                                  value={formData.image_url} 
                                  onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-600 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                                  placeholder="https://..."
                              />
                          </div>
                      </div>

                      {/* Right Column: Text Fields */}
                      <div className="md:col-span-8 order-2 space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {/* Basic Info */}
                              <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                                <input 
                                    required
                                    type="text" 
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white transition-all shadow-sm"
                                    placeholder="Dr. Name"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Specialization</label>
                                <input 
                                    required
                                    type="text" 
                                    value={formData.specialization}
                                    onChange={e => setFormData({...formData, specialization: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white transition-all shadow-sm"
                                    placeholder="e.g. Orthodontist"
                                />
                              </div>
                              
                              {/* Contact Info */}
                              <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Email (For Login)</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3.5 text-slate-400" size={16} />
                                    <input 
                                        required
                                        type="email" 
                                        value={formData.email}
                                        onChange={e => setFormData({...formData, email: e.target.value})}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white transition-all shadow-sm"
                                        placeholder="doctor@clinic.com"
                                    />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Phone</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3.5 text-slate-400" size={16} />
                                    <input 
                                        type="tel" 
                                        value={formData.phone}
                                        onChange={e => setFormData({...formData, phone: e.target.value})}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white transition-all shadow-sm"
                                        placeholder="+91..."
                                    />
                                </div>
                              </div>
                              
                              {/* Role & Visibility */}
                              <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Employment Type</label>
                                <select
                                    value={formData.employment_type}
                                    onChange={e => setFormData({...formData, employment_type: e.target.value as any})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white transition-all shadow-sm"
                                >
                                    <option value="regular">Regular (Mon-Sat)</option>
                                    <option value="visiting">Visiting Consultant</option>
                                    <option value="guest">Guest</option>
                                </select>
                              </div>

                              <div className="flex items-end">
                                <label className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 cursor-pointer w-full h-[50px] shadow-sm hover:border-brand-200 transition-colors">
                                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${formData.is_visible ? 'bg-brand-600 border-brand-600' : 'border-slate-300 bg-slate-50'}`}>
                                        {formData.is_visible && <Check size={14} className="text-white" />}
                                    </div>
                                    <input 
                                        type="checkbox"
                                        checked={formData.is_visible}
                                        onChange={e => setFormData({...formData, is_visible: e.target.checked})}
                                        className="hidden"
                                    />
                                    <span className="text-sm font-medium text-slate-700">Visible on Website</span>
                                </label>
                              </div>
                          </div>

                          {/* Extended Profile Fields */}
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                                <Award size={14} /> Credentials / Tags
                            </label>
                            <div className="w-full min-h-[50px] px-3 py-2 rounded-xl border border-slate-200 bg-white focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-brand-500 transition-all shadow-sm flex flex-wrap gap-2">
                                {formData.credentials.map((tag, idx) => (
                                    <span key={idx} className="inline-flex items-center gap-1 bg-brand-50 text-brand-700 px-2 py-1 rounded-lg text-sm font-medium border border-brand-100">
                                        {tag}
                                        <button type="button" onClick={() => removeTag(tag)} className="hover:bg-brand-200 rounded-full p-0.5"><X size={12} /></button>
                                    </span>
                                ))}
                                <input 
                                    type="text" 
                                    value={formData.tagInput}
                                    onChange={e => setFormData({...formData, tagInput: e.target.value})}
                                    onKeyDown={handleTagKeyDown}
                                    className="flex-grow outline-none bg-transparent min-w-[120px] text-sm py-1"
                                    placeholder={formData.credentials.length === 0 ? "Type degree (e.g. MDS) and press Enter" : ""}
                                />
                            </div>
                            <p className="text-[10px] text-slate-400 pl-1">Press Enter or Comma to add a tag.</p>
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                                <FileText size={14} /> Professional Bio
                            </label>
                            <textarea 
                                rows={4}
                                value={formData.bio}
                                onChange={e => setFormData({...formData, bio: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white text-sm leading-relaxed shadow-sm transition-all resize-none"
                                placeholder="Write a short professional biography..."
                            ></textarea>
                          </div>
                      </div>
                  </div>
              </div>

              <div className="flex gap-4 justify-end pt-4">
                  <button 
                    type="button" 
                    onClick={resetDoctorForm}
                    className="px-6 py-3 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="bg-brand-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/30 flex items-center gap-2 active:scale-95 disabled:opacity-70 disabled:scale-100"
                  >
                    {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                    Save Changes
                  </button>
              </div>
           </form>
        ) : (
           <div className="grid grid-cols-1 gap-4">
              {dentists.map(dentist => (
                  <div key={dentist.id} className="p-4 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between hover:border-slate-300 transition-all bg-white hover:shadow-md">
                      <div className="flex items-center gap-5 mb-4 md:mb-0 w-full md:w-auto">
                          <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200 shadow-sm">
                              {dentist.image_url ? (
                                  <img src={dentist.image_url} alt={dentist.name} className="w-full h-full object-cover" />
                              ) : (
                                  <div className={`w-full h-full flex items-center justify-center text-xl font-bold ${dentist.is_visible ? 'bg-brand-50 text-brand-600' : 'bg-slate-100 text-slate-400'}`}>
                                      {dentist.name.charAt(0)}
                                  </div>
                              )}
                          </div>
                          <div>
                              <h4 className="font-bold text-slate-900 flex items-center gap-2 text-lg">
                                  {dentist.name}
                                  {!dentist.is_visible && (
                                      <span className="bg-slate-100 text-slate-500 text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 border border-slate-200">
                                          <EyeOff size={10} /> Hidden
                                      </span>
                                  )}
                              </h4>
                              <p className="text-sm text-brand-600 font-medium flex items-center gap-1.5 mb-0.5">
                                  <Stethoscope size={14} /> {dentist.specialization}
                              </p>
                              {dentist.credentials && dentist.credentials.length > 0 && (
                                  <div className="flex flex-wrap gap-1 mt-1">
                                      {dentist.credentials.map((c, i) => (
                                          <span key={i} className="text-[10px] bg-slate-50 text-slate-500 px-1.5 py-0.5 rounded border border-slate-100">{c}</span>
                                      ))}
                                  </div>
                              )}
                          </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
                          {dentist.email && (
                              <button 
                                onClick={() => {
                                    const link = getInviteLink(dentist.email!, dentist.name);
                                    navigator.clipboard.writeText(link);
                                    showToast('Invite link copied to clipboard!', 'success');
                                }}
                                className="px-3 py-2 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors border border-indigo-100 flex items-center gap-2"
                              >
                                  <Copy size={12} /> Copy Invite
                              </button>
                          )}
                          <div className="h-8 w-px bg-slate-200 mx-2 hidden md:block"></div>
                          <button 
                            onClick={() => handleEdit(dentist)}
                            className="p-2.5 text-slate-500 hover:bg-slate-100 hover:text-brand-600 rounded-xl transition-colors border border-transparent hover:border-slate-200"
                            title="Edit Profile"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeleteDoctor(dentist.id)}
                            disabled={isDeleting === dentist.id}
                            className="p-2.5 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-xl transition-colors disabled:opacity-50 border border-transparent hover:border-red-100"
                            title="Remove Specialist"
                          >
                            {isDeleting === dentist.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                          </button>
                      </div>
                  </div>
              ))}

              {dentists.length === 0 && (
                  <div className="text-center py-16 px-4 text-slate-400 italic bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                          <UserPlus size={32} className="text-slate-300" />
                      </div>
                      <p className="text-lg font-medium text-slate-600 mb-1">No specialists found</p>
                      <p className="text-sm">Add your first doctor to get started.</p>
                  </div>
              )}
           </div>
        )}
      </div>
    </div>
    </>
  );
};
