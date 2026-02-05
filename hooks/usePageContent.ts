
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const usePageContent = (pageSlug: string) => {
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const { data, error } = await supabase
          .from('service_content')
          .select('section_key, image_url')
          .eq('page_slug', pageSlug);

        if (error) {
          console.error(`Error fetching content for ${pageSlug}:`, error);
          return;
        }

        if (data) {
          const contentMap: Record<string, string> = {};
          data.forEach(item => {
            contentMap[item.section_key] = item.image_url;
          });
          setContent(contentMap);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [pageSlug]);

  return { content, loading };
};
