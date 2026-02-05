
import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { DB_GalleryImage } from '../types';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [images, setImages] = useState<DB_GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const { data, error } = await supabase
          .from('gallery_images')
          .select('*')
          .order('sort_order', { ascending: true });
        
        if (error) throw error;
        if (data) setImages(data);
      } catch (err) {
        console.error('Error fetching gallery:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, []);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') navigateLightbox('prev');
      if (e.key === 'ArrowRight') navigateLightbox('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, images.length]);

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (lightboxIndex === null) return;
    if (direction === 'prev') {
      setLightboxIndex(lightboxIndex === 0 ? images.length - 1 : lightboxIndex - 1);
    } else {
      setLightboxIndex(lightboxIndex === images.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
        const { current } = scrollRef;
        const scrollAmount = direction === 'left' ? -300 : 300;
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (loading) return null;
  if (images.length === 0) return null;

  return (
    <div className="relative group/gallery mb-16">
        {/* Navigation Buttons */}
        <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 shadow-lg text-slate-700 p-2 rounded-full -ml-4 border border-slate-100 hover:bg-white hover:scale-110 transition-all opacity-0 group-hover/gallery:opacity-100 hidden md:block"
        >
            <ChevronLeft size={24} />
        </button>
        <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 shadow-lg text-slate-700 p-2 rounded-full -mr-4 border border-slate-100 hover:bg-white hover:scale-110 transition-all opacity-0 group-hover/gallery:opacity-100 hidden md:block"
        >
            <ChevronRight size={24} />
        </button>

        {/* Carousel Strip */}
        <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory px-1 items-center"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
            {images.map((img, idx) => (
                <div 
                    key={img.id}
                    onClick={() => setLightboxIndex(idx)}
                    className="flex-shrink-0 h-64 md:h-72 relative rounded-xl overflow-hidden cursor-pointer border border-slate-100 shadow-sm hover:shadow-lg transition-all group snap-center"
                >
                    <img 
                        src={img.image_url} 
                        alt={img.caption || 'Gallery Image'} 
                        className="h-full w-auto max-w-none object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                            <ZoomIn size={20} />
                        </div>
                    </div>
                    {img.caption && (
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                            <p className="text-white text-xs font-medium truncate">{img.caption}</p>
                        </div>
                    )}
                </div>
            ))}
        </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div 
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={() => setLightboxIndex(null)}
        >
            <button 
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
                className="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-[110]"
            >
                <X size={32} />
            </button>
            
            <button 
                onClick={(e) => { e.stopPropagation(); navigateLightbox('prev'); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors hidden md:block z-[110]"
            >
                <ChevronLeft size={40} />
            </button>

            <button 
                onClick={(e) => { e.stopPropagation(); navigateLightbox('next'); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors hidden md:block z-[110]"
            >
                <ChevronRight size={40} />
            </button>

            <div 
                className="max-w-7xl w-full h-full flex flex-col items-center justify-center p-4"
                onClick={(e) => e.stopPropagation()}
            >
                <img 
                    src={images[lightboxIndex].image_url} 
                    alt={images[lightboxIndex].caption} 
                    className="max-h-[85vh] w-auto object-contain rounded shadow-2xl"
                />
                {images[lightboxIndex].caption && (
                    <div className="mt-4 text-center">
                        <p className="text-white text-lg font-medium">{images[lightboxIndex].caption}</p>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};
