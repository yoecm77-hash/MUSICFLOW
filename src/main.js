import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://acirmuybinrqxzxpeeth.supabase.co',
  'TU_CLAVE_PUBLICABLE'
);

window.supabase = supabase;

console.log('MUSICFLOW conectado a Supabase');
