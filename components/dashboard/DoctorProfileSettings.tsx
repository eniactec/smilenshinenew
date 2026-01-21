
import React, { useState, useEffect } from 'react';
import { User, Save, Loader2, Link as LinkIcon, Award, FileText } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { DB_Dentist } from '../../types';

export const DoctorProfileSettings: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<DB_Dentist | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    image_url: '',
    bio: '',
    credentialsStr: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('dentists')
        .select('*')
        .eq('email', user.email) // Linking auth user to dentist table via email
        .single();

      if (error) {
          console.error("Profile fetch error", error);
          // If no profile found, we just stop loading. 
          // In a real app, you might auto-create one or show an error.
          setLoading(false);
          return;
      }

      setProfile(data);
      setFormData({
        name: data.name || '',
        specialization: data.specialization || '',
        image_url: data.image_url || '',
        bio: data.bio || '',
        credentialsStr: data.credentials ? data.credentials.join(', ') : ''
      });
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);

    try {
      // Parse credentials string back to array
      const credentialsArray = formData.credentialsStr
        .split(',')
        .map(c => c.trim())
        .filter(c => c.length > 0);

      const updates = {
        name: formData.name,
        specialization: formData.specialization,
        image_url: formData.image_url,
        bio: formData.bio,
        credentials: credentialsArray
      };

      const { error } = await supabase
        .from('dentists')
        .update(updates)
        .eq('id', profile.id);

      if (error) throw error;
      alert('Profile updated successfully! Your changes are now live on the website.');
    } catch (error: any) {
      alert('Error updating profile: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-12 text-center"><Loader2 className="animate-spin mx-auto text-brand-600 mb-2" size={32} /><p className="text-slate-500">Loading your profile...</p></div>;
  
  if (!profile) return (
    <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
        <User size={48} className="mx-auto text-slate-300 mb-4" />
        <h3 className="text-lg font-bold text-slate-900">Profile Not Found</h3>
        <p className="text-slate-500 max-w-md mx-auto mt-2">
            We couldn't find a doctor profile linked to your email address. Please contact the administrator to have your profile created.
        </p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand-50 rounded-2xl text-brand-600 shadow-sm">
                <User size={24} />
            </div>
            <div>
                <h2 className="text-xl font-bold text-slate-900">Doctor Profile Settings</h2>
                <p className="text-slate-500 text-sm">Update your public details visible on the "Our Team" page.</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Form */}
            <div className="lg:col-span-2 order-2 lg:order-1">
                <form onSubmit={handleSave} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Display Name</label>
                            <input 
                                required
                                type="text" 
                                value={formData.name}
                                onChange={e => setFormData({...formData, name: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm font-medium"
                                placeholder="Dr. John Doe"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Specialization / Role</label>
                            <input 
                                required
                                type="text" 
                                value={formData.specialization}
                                onChange={e => setFormData({...formData, specialization: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm font-medium"
                                placeholder="e.g. Senior Orthodontist"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-2">
                            <LinkIcon size={14} /> Profile Image URL
                        </label>
                        <input 
                            type="url" 
                            value={formData.image_url}
                            onChange={e => setFormData({...formData, image_url: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm text-slate-600"
                            placeholder="https://example.com/my-photo.jpg"
                        />
                        <p className="text-[10px] text-slate-400 mt-2 bg-slate-50 p-2 rounded border border-slate-100">
                            Tip: You can use a hosted image URL from Unsplash, LinkedIn, or your clinic's media library.
                        </p>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-2">
                            <Award size={14} /> Credentials / Degrees
                        </label>
                        <input 
                            type="text" 
                            value={formData.credentialsStr}
                            onChange={e => setFormData({...formData, credentialsStr: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
                            placeholder="B.D.S., M.D.S., FAGE (Comma separated)"
                        />
                        <p className="text-[10px] text-slate-400 mt-1">Separate multiple degrees with commas.</p>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-2">
                            <FileText size={14} /> Professional Bio
                        </label>
                        <textarea 
                            rows={5}
                            value={formData.bio}
                            onChange={e => setFormData({...formData, bio: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none text-sm leading-relaxed"
                            placeholder="Describe your experience, education, and philosophy..."
                        ></textarea>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex justify-end">
                        <button 
                            type="submit" 
                            disabled={saving}
                            className="bg-slate-900 text-white font-bold py-3.5 px-8 rounded-xl hover:bg-slate-800 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 min-w-[160px]"
                        >
                            {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                            {saving ? 'Saving...' : 'Save Profile'}
                        </button>
                    </div>
                </form>
            </div>

            {/* Preview Card */}
            <div className="lg:col-span-1 order-1 lg:order-2">
                <div className="sticky top-8">
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-3 text-center tracking-widest">Live Website Preview</label>
                    
                    <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 group max-w-sm mx-auto transform transition-all duration-300 hover:-translate-y-1">
                      <div className="aspect-[4/3] overflow-hidden relative bg-slate-100">
                        {formData.image_url ? (
                            <img 
                            src={formData.image_url} 
                            alt="Preview" 
                            className="w-full h-full object-cover"
                            onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Invalid+Image+URL')}
                            />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50">
                                <User size={48} className="mb-2 opacity-50" />
                                <span className="text-xs font-medium">No Image Set</span>
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                            <span className="text-white text-xs font-bold tracking-widest uppercase">View Details</span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h4 className="text-xl font-bold text-slate-900 mb-1">{formData.name || 'Dr. Name'}</h4>
                        <p className="text-brand-600 font-bold text-xs mb-3 uppercase tracking-wide">{formData.specialization || 'Specialization'}</p>
                        <div className="flex flex-wrap gap-1 mb-4">
                            {formData.credentialsStr.split(',').map((c, i) => c.trim() && (
                                <span key={i} className="px-2 py-0.5 bg-slate-50 text-slate-600 text-[10px] rounded border border-slate-200 font-medium">
                                    {c}
                                </span>
                            ))}
                            {!formData.credentialsStr && (
                                <span className="px-2 py-0.5 bg-slate-50 text-slate-400 text-[10px] rounded border border-slate-200 border-dashed">
                                    Degrees
                                </span>
                            )}
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed line-clamp-4">
                          {formData.bio || 'Your professional biography will appear here. This gives patients a brief overview of your expertise and background.'}
                        </p>
                      </div>
                    </div>
                    
                    <p className="text-center text-[10px] text-slate-400 mt-4">
                        This preview shows how your card appears on the "Our Team" page.
                    </p>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
