
import { createClient } from
  'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://jzslchqqxravolfzlghm.supabase.co';
const SUPABASE_KEY = 'sb_publishable_yKew9jVFsB3e8gCUK1zvlg_5ZNyMqkt';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

export async function verificaAccesso() {
  const { data: { session } } =
    await supabase.auth.getSession();

  if (!session) {
    window.location.replace('login.html');
    return false;
  }

  return true;
}

export async function logout() {
  await supabase.auth.signOut();
  window.location.replace('login.html');
}
