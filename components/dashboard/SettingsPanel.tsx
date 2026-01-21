
import React, { useState } from 'react';
import { Trash2, Edit2, Save, Eye, EyeOff, Loader2, UserPlus, Mail, Phone, Stethoscope, Link as LinkIcon, AlertTriangle, FileText, Award, Image, UploadCloud, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { DB_Dentist } from '../../types';

interface SettingsPanelProps {
  dentists: DB_Dentist[];
  refreshDentists: () => Promise<void>;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ dentists, refreshDentists }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  
  // Upload State
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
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
    credentialsStr: string;
  }>({
    name: '',
    specialization: '',
    email: '',
    phone: '',
    employment_type: 'regular',
    is_visible: true,
    available_days: [1, 2, 3, 4, 5, 6], // Default Mon-Sat
    bio: '',
    image_url: '',
    credentialsStr: ''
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
      credentialsStr: ''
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
      credentialsStr: dentist.credentials ? dentist.credentials.join(', ') : ''
    });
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
      alert('Please upload an image file (PNG, JPG, etc).');
      return;
    }
    
    // Max size 5MB
    if (file.size > 5 * 1024 * 1024) {
        alert('File size too large. Please upload an image smaller than 5MB.');
        return;
    }

    setIsUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `staff-photos/${fileName}`;

      // Upload to 'images' bucket (assuming it exists, standard in Supabase starters)
      const { error: uploadError } = await supabase.storage
        .from('images') 
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      setFormData(prev => ({ ...prev, image_url: publicUrl }));
    } catch (error: any) {
      console.error('Upload error:', error);
      alert('Failed to upload image. ensure the "images" bucket exists in your Supabase project with public access.');
    } finally {
      setIsUploading(false);
    }
  };

  // --- End Image Upload Handlers ---

  const handleSaveDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Parse credentials string to array
      const credentialsArray = formData.credentialsStr
        .split(',')
        .map(c => c.trim())
        .filter(c => c.length > 0);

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
        credentials: credentialsArray
      };

      if (editingId && editingId !== 'new') {
        // Update
        const { error } = await supabase
          .from('dentists')
          .update(payload)
          .eq('id', editingId);
        
        if (error) throw error;
      } else {
        // Create
        const { error } = await supabase
          .from('dentists')
          .insert([payload]);
        
        if (error) throw error;
      }

      await refreshDentists();
      resetDoctorForm();
    } catch (err: any) {
      alert('Error saving staff member: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteDoctor = async (id: string) => {
        if (!confirm('Are you sure you want to permanently remove this specialist?\n\nThis will delete their schedule. This action cannot be undone.')) return;
        
        setIsDeleting(id);
        try {
            // STEP 1: Strict Check for Appointments (History)
            const { count: appointmentCount, error: checkError } = await supabase
                .from('appointments')
                .select('id', { count: 'exact', head: true })
                .eq('dentist_id', id);

            if (checkError) throw checkError;

            if (appointmentCount && appointmentCount > 0) {
                alert(`⚠️ Action Blocked\n\nThis specialist has ${appointmentCount} appointment record(s).\n\nTo preserve patient history, you cannot delete this profile. Please toggle "Visible on Website" to off instead.`);
                return;
            }

            // STEP 2: Clean up Slots
            const { error: slotError } = await supabase
                .from('availability_slots')
                .delete()
                .eq('dentist_id', id);

            if (slotError) {
                 throw new Error('Could not clear schedule slots. ' + slotError.message);
            }

            // STEP 3: Delete the Dentist
            const { error: deleteError } = await supabase.from('dentists').delete().eq('id', id);
            
            if (deleteError) throw deleteError;

            await refreshDentists();
            if (editingId === id) resetDoctorForm();
            alert('Staff member removed successfully.');
        } catch (err: any) {
             console.error('Delete failed:', err);
             alert('Error deleting staff: ' + err.message);
        } finally {
            setIsDeleting(null);
        }
  };
  
  const getInviteLink = (email: string, name: string) => {
      const baseUrl = window.location.origin + window.location.pathname;
      return `${baseUrl}#/register?type=staff&email=${encodeURIComponent(email)}&name=${encodeURIComponent(name)}`;
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50/50 gap-4">
         <div>
            <h3 className="font-bold text-lg text-slate-900">Staff Management</h3>
            <p className="text-sm text-slate-500">Manage doctors, set visibility, and configure profiles.</p>
         </div>
         {!editingId && (
            <button 
              onClick={() => setEditingId('new')}
              className="bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10"
            >
              <UserPlus size={18} /> Add Specialist
            </button>
         )}
      </div>

      <div className="p-6">
        {editingId ? (
           <form onSubmit={handleSaveDoctor} className="max-w-4xl mx-auto space-y-6 animate-fade-in">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2 border-b border-slate-200 pb-4">
                     {editingId === 'new' ? <UserPlus size={20} className="text-brand-600"/> : <Edit2 size={20} className="text-brand-600"/>}
                     {editingId === 'new' ? 'Add New Specialist' : 'Edit Specialist Details'}
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      
                      {/* Left Column: Image Upload (Takes 4 cols on desktop) */}
                      <div className="md:col-span-4 order-2 md:order-1">
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Profile Photo</label>
                          <div 
                              className={`relative group w-full aspect-[3/4] rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden bg-white ${isDragging ? 'border-brand-500 bg-brand-50' : 'border-slate-300 hover:border-brand-400 hover:bg-slate-50'}`}
                              onDragEnter={handleDrag}
                              onDragLeave={handleDrag}
                              onDragOver={handleDrag}
                              onDrop={handleDrop}
                              onClick={() => document.getElementById('file-upload')?.click()}
                          >
                              {formData.image_url ? (
                                  <>
                                      <img src={formData.image_url} alt="Profile" className="w-full h-full object-cover" />
                                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                          <div className="text-white font-bold flex flex-col items-center gap-2">
                                              <UploadCloud size={24} />
                                              <span className="text-xs">Change Photo</span>
                                          </div>
                                      </div>
                                      <button 
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setFormData(prev => ({ ...prev, image_url: '' }));
                                        }}
                                        className="absolute top-2 right-2 bg-white text-red-500 p-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                                        title="Remove Image"
                                      >
                                          <X size={14} />
                                      </button>
                                  </>
                              ) : (
                                  <div className="text-center p-6">
                                      <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors">
                                          <Image size={24} />
                                      </div>
                                      <p className="text-sm font-bold text-slate-600 mb-1">Click to Upload</p>
                                      <p className="text-xs text-slate-400">or Drag & Drop</p>
                                  </div>
                              )}
                              
                              {isUploading && (
                                  <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center z-10">
                                      <div className="text-center">
                                          <Loader2 className="animate-spin text-brand-600 mx-auto mb-2" size={32} />
                                          <p className="text-xs font-bold text-slate-600">Uploading...</p>
                                      </div>
                                  </div>
                              )}
                              
                              <input 
                                  id="file-upload" 
                                  type="file" 
                                  className="hidden" 
                                  accept="image/*"
                                  onChange={handleFileSelect}
                              />
                          </div>
                          
                          <div className="mt-3">
                              <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Or paste image URL:</label>
                              <input 
                                  type="text" 
                                  value={formData.image_url} 
                                  onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-600 focus:border-brand-500 outline-none"
                                  placeholder="https://..."
                              />
                          </div>
                      </div>

                      {/* Right Column: Text Fields (Takes 8 cols) */}
                      <div className="md:col-span-8 order-1 md:order-2 space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Basic Info */}
                              <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Full Name</label>
                                <input 
                                    required
                                    type="text" 
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
                                    placeholder="Dr. Name"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Specialization</label>
                                <input 
                                    required
                                    type="text" 
                                    value={formData.specialization}
                                    onChange={e => setFormData({...formData, specialization: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
                                    placeholder="e.g. Orthodontist"
                                />
                              </div>
                              
                              {/* Contact Info */}
                              <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Email (For Login)</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 text-slate-400" size={16} />
                                    <input 
                                        required
                                        type="email" 
                                        value={formData.email}
                                        onChange={e => setFormData({...formData, email: e.target.value})}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
                                        placeholder="doctor@clinic.com"
                                    />
                                </div>
                              </div>
                              <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Phone</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3 text-slate-400" size={16} />
                                    <input 
                                        type="tel" 
                                        value={formData.phone}
                                        onChange={e => setFormData({...formData, phone: e.target.value})}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
                                        placeholder="+91..."
                                    />
                                </div>
                              </div>
                              
                              {/* Role & Visibility */}
                              <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Employment Type</label>
                                <select
                                    value={formData.employment_type}
                                    onChange={e => setFormData({...formData, employment_type: e.target.value as any})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
                                >
                                    <option value="regular">Regular (Mon-Sat)</option>
                                    <option value="visiting">Visiting Consultant</option>
                                    <option value="guest">Guest</option>
                                </select>
                              </div>

                              <div className="flex items-center gap-4">
                                <label className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 cursor-pointer w-full h-[50px] mt-6">
                                    <input 
                                        type="checkbox"
                                        checked={formData.is_visible}
                                        onChange={e => setFormData({...formData, is_visible: e.target.checked})}
                                        className="w-5 h-5 text-brand-600 rounded focus:ring-brand-500 border-gray-300"
                                    />
                                    <span className="text-sm font-medium text-slate-700">Visible on Website</span>
                                </label>
                              </div>
                          </div>

                          {/* Extended Profile Fields */}
                          <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 flex items-center gap-2">
                                <Award size={14} /> Credentials (Tags)
                            </label>
                            <input 
                                type="text" 
                                value={formData.credentialsStr}
                                onChange={e => setFormData({...formData, credentialsStr: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white text-sm"
                                placeholder="B.D.S., M.D.S. (Comma separated)"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Professional Bio</label>
                            <textarea 
                                rows={4}
                                value={formData.bio}
                                onChange={e => setFormData({...formData, bio: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white text-sm leading-relaxed"
                                placeholder="Write a short professional biography..."
                            ></textarea>
                          </div>
                      </div>
                  </div>
              </div>

              <div className="flex gap-3 justify-end">
                  <button 
                    type="button" 
                    onClick={resetDoctorForm}
                    className="px-6 py-3 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="bg-brand-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors flex items-center gap-2 shadow-lg shadow-brand-500/20"
                  >
                    {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                    Save Details
                  </button>
              </div>
           </form>
        ) : (
           <div className="grid grid-cols-1 gap-4">
              {dentists.map(dentist => (
                  <div key={dentist.id} className="p-4 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between hover:border-slate-300 transition-colors bg-white">
                      <div className="flex items-center gap-4 mb-4 md:mb-0">
                          <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                              {dentist.image_url ? (
                                  <img src={dentist.image_url} alt={dentist.name} className="w-full h-full object-cover" />
                              ) : (
                                  <div className={`w-full h-full flex items-center justify-center text-lg font-bold ${dentist.is_visible ? 'bg-brand-50 text-brand-600' : 'bg-slate-100 text-slate-400'}`}>
                                      {dentist.name.charAt(0)}
                                  </div>
                              )}
                          </div>
                          <div>
                              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                  {dentist.name}
                                  {!dentist.is_visible && <EyeOff size={14} className="text-slate-400" />}
                              </h4>
                              <p className="text-sm text-slate-500 flex items-center gap-1">
                                  <Stethoscope size={12} /> {dentist.specialization}
                              </p>
                              {dentist.email && (
                                  <p className="text-xs text-slate-400 mt-1">{dentist.email}</p>
                              )}
                          </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                          {dentist.email && (
                              <button 
                                onClick={() => {
                                    const link = getInviteLink(dentist.email!, dentist.name);
                                    navigator.clipboard.writeText(link);
                                    alert('Invite link copied to clipboard!');
                                }}
                                className="px-3 py-2 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors border border-indigo-100"
                              >
                                  Copy Invite Link
                              </button>
                          )}
                          <button 
                            onClick={() => handleEdit(dentist)}
                            className="p-2 text-slate-500 hover:bg-slate-100 hover:text-brand-600 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeleteDoctor(dentist.id)}
                            disabled={isDeleting === dentist.id}
                            className="p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors disabled:opacity-50"
                            title="Remove"
                          >
                            {isDeleting === dentist.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                          </button>
                      </div>
                  </div>
              ))}

              {dentists.length === 0 && (
                  <div className="text-center py-12 text-slate-400 italic bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                      No specialists found. Add one to get started.
                  </div>
              )}
           </div>
        )}
      </div>
    </div>
  );
};
