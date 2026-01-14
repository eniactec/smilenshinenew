import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ojxtsjmowvocewzwglbl.supabase.co';
const supabaseKey = 'sb_publishable_pF7BzD3dcc4vBXxbtj1Xwg_84QFM786';

export const supabase = createClient(supabaseUrl, supabaseKey);