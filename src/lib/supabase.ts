import { Database } from '@/types/database.types';
import { createClient } from '@supabase/supabase-js';
import 'expo-sqlite/localStorage/install';

export const supabase = createClient<Database>(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  {
    auth: {
      // Na web, a página também é montada no servidor (Node), que não tem localStorage.
      // Lá o valor fica undefined e o Supabase guarda a sessão só na memória.
      storage: globalThis.localStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);
