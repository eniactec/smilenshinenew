
import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Loader2, UploadCloud, Image as ImageIcon } from 'lucide-react';
import { DB_ServiceContent } from '../../types';

export const ContentManager: React.FC = () => {
  const [selectedPage, setSelectedPage] = useState<string>('dental-implants');
  const [content, setContent] = useState<DB_ServiceContent[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  
  // Mapping of slug to readable name
  const pages = [
    { slug: 'dental-implants', name: 'Dental Implants' },
    { slug: 'child-dentistry', name: 'Child Dentistry' },
    { slug: 'teeth-scaling', name: 'Teeth Scaling' },
    { slug: 'orthodontics', name: 'Orthodontics' },
    { slug: 'oral-surgery', name: 'Surgical Extraction' },
    { slug: 'root-canal', name: 'Root Canal & Fillings' },
    { slug: 'crowns-bridges', name: 'Crowns & Bridges' },
    { slug: 'teeth-whitening', name: 'Teeth Whitening' },
    { slug: 'digital-xrays', name: 'Dental X-Ray' },
    { slug: 'dentures', name: 'Dentures' },
    { slug: 'gum-surgeries', name: 'Gum Surgeries' },
    { slug: 'laminates-veneers', name: 'Laminates & Veneers' },
    { slug: 'preventive-care', name: 'Preventive Care' },
    { slug: 'laser-dentistry', name: 'Dental Laser' }
  ];

  useEffect(() => {
    fetchContent();
  }, [selectedPage]);

  const fetchContent = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('service_content')
      .select('*')
      .eq('page_slug', selectedPage)
      .order('id');
    
    setContent(data || []);
    setLoading(false);
  };

  const handleImageUpload = async (file: File, item: DB_ServiceContent) => {
    try {
        setUploading(item.section_key);
        const fileExt = file.name.split('.').pop();
        const fileName = `services/${selectedPage}/${item.section_key}_${Date.now()}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage.from('images').upload(fileName, file);
        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('images').getPublicUrl(fileName);
        
        // Update DB
        const { error: dbError } = await supabase
            .from('service_content')
            .update({ image_url: data.publicUrl })
            .eq('id', item.id);

        if (dbError) throw dbError;

        await fetchContent(); // Refresh UI
        alert('Image updated successfully!');
    } catch (err: any) {
        alert('Update failed: ' + err.message);
    } finally {
        setUploading(null);
    }
  };

  const initializeDefaultContent = async () => {
    setLoading(true);
    try {
        const defaultSections = [
            { key: 'main_laser_image', label: 'Main Laser Procedure' },
            { key: 'detail_laser_image', label: 'Laser Detail Overlay' }
        ];

        for (const section of defaultSections) {
             await supabase.from('service_content').upsert({
                page_slug: selectedPage,
                section_key: section.key,
                label: section.label,
                image_url: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000'
             }, { onConflict: 'page_slug,section_key' });
        }
        await fetchContent();
        alert('Content initialized with defaults!');
    } catch (err: any) {
        alert('Init failed: ' + err.message);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
         <div>
             <h3 className="font-bold text-lg text-slate-900">Site Content Manager</h3>
             <p className="text-sm text-slate-500">Update images for service pages.</p>
         </div>
         <select 
            value={selectedPage} 
            onChange={(e) => setSelectedPage(e.target.value)}
            className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 bg-white shadow-sm outline-none focus:ring-2 focus:ring-brand-500"
         >
             {pages.map(p => (
                 <option key={p.slug} value={p.slug}>{p.name}</option>
             ))}
         </select>
      </div>

      <div className="p-8 bg-slate-50/30 flex-1">
          {loading ? (
              <div className="flex justify-center py-20"><Loader2 className="animate-spin text-slate-400" size={32} /></div>
          ) : content.length === 0 ? (
              <div className="text-center py-20">
                  <div className="text-slate-400 italic mb-6">No editable content found for this page.</div>
                  <button 
                    onClick={initializeDefaultContent}
                    className="px-6 py-2 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-colors shadow-lg"
                  >
                      Initialize Default Content
                  </button>
              </div>
          ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {content.map(item => (
                      <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                          <div className="flex justify-between items-center mb-4">
                              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                  <ImageIcon size={18} className="text-brand-500" />
                                  {item.label || item.section_key}
                              </h4>
                              <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded font-mono">{item.section_key}</span>
                          </div>
                          
                          <div className="aspect-video bg-slate-100 rounded-xl overflow-hidden mb-6 relative group">
                              <img src={item.image_url} alt={item.label} className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                  <label className="cursor-pointer bg-white text-slate-900 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-slate-100 transition-colors">
                                      <UploadCloud size={14} /> Change Image
                                      <input 
                                        type="file" 
                                        accept="image/*" 
                                        className="hidden" 
                                        onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0], item)}
                                        disabled={uploading === item.section_key}
                                      />
                                  </label>
                              </div>
                              {uploading === item.section_key && (
                                  <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                                      <Loader2 className="animate-spin text-brand-600" size={32} />
                                  </div>
                              )}
                          </div>

                          <div className="flex gap-2">
                              <input 
                                readOnly 
                                value={item.image_url} 
                                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-500 truncate outline-none" 
                              />
                          </div>
                      </div>
                  ))}
              </div>
          )}
      </div>
    </div>
  );
};
