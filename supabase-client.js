import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://rivtmpmphcglejitesti.supabase.co';

const SUPABASE_ANON_KEY = 'sb_publishable_DOUmRAiP5tZZDP-3dc7D9g_QfbOKv4n';

window.supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

console.log('[Supabase] Клиент инициализирован');