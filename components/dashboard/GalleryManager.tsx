
import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Loader2, UploadCloud, Trash2, Plus, GripVertical } from 'lucide-react';
import { DB_GalleryImage } from '../../types';

export const GalleryManager: React.FC = () => {
  const [images, setImages] = useState<DB_GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('gallery_images')
      .select('*')
      .order('sort_order', { ascending: true });
    
    setImages(data || []);
    setLoading(false);
  };

  const handleUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
    }
    
    setUploading(true);
    try {
        const fileExt = file.name.split('.').pop();
        const fileName = `gallery/${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage.from('images').upload(fileName, file);
        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from('images').getPublicUrl(fileName);
        
        const { error: dbError } = await supabase
            .from('gallery_images')
            .insert([{ 
                image_url: urlData.publicUrl, 
                caption: '', 
                sort_order: images.length + 1 
            }]);

        if (dbError) throw dbError;

        await fetchImages();
    } catch (err: any) {
        alert('Upload failed: ' + err.message);
    } finally {
        setUploading(false);
    }
  };

  const handleDelete = async (id: number) => {
      if (!confirm('Are you sure you want to remove this image?')) return;
      
      const { error } = await supabase.from('gallery_images').delete().eq('id', id);
      if (error) {
          alert('Delete failed');
      } else {
          setImages(images.filter(img => img.id !== id));
      }
  };

  const handleCaptionChange = async (id: number, newCaption: string) => {
      // Optimistic update
      setImages(prev => prev.map(img => img.id === id ? { ...img, caption: newCaption } : img));
      
      // Debounced update could be better, but simple onBlur is usually fine for admin panels
      await supabase.from('gallery_images').update({ caption: newCaption }).eq('id', id);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
         <div>
             <h3 className="font-bold text-lg text-slate-900">Gallery Manager</h3>
             <p className="text-sm text-slate-500">Manage images displayed on the homepage gallery.</p>
         </div>
         <label className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-lg shadow-brand-500/20">
             {uploading ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
             Add Image
             <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                disabled={uploading}
                onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])}
             />
         </label>
      </div>

      <div className="p-8 bg-slate-50/30 flex-1">
          {loading ? (
              <div className="flex justify-center py-20"><Loader2 className="animate-spin text-slate-400" size={32} /></div>
          ) : images.length === 0 ? (
              <div className="text-center py-20 text-slate-400 italic">No images in gallery. Add some to show them on the homepage.</div>
          ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {images.map((img) => (
                      <div key={img.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm group">
                          <div className="aspect-[4/3] bg-slate-100 rounded-xl overflow-hidden mb-4 relative">
                              <img src={img.image_url} alt="Gallery" className="w-full h-full object-cover" />
                              <button 
                                onClick={() => handleDelete(img.id)}
                                className="absolute top-2 right-2 bg-white/90 p-2 rounded-lg text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                  <Trash2 size={16} />
                              </button>
                          </div>
                          
                          <div className="space-y-2">
                              <label className="block text-xs font-bold text-slate-400 uppercase">Caption</label>
                              <input 
                                  type="text" 
                                  defaultValue={img.caption}
                                  onBlur={(e) => handleCaptionChange(img.id, e.target.value)}
                                  placeholder="Enter caption..."
                                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-brand-500 transition-colors"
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
