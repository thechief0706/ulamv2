import { supabaseAdmin } from './lib/supabase-admin';

async function checkData() {
  const { data, error } = await supabaseAdmin
    .from('dishes')
    .select('*');
  
  if (error) {
    console.error('Error fetching data:', error);
  } else {
    console.log('Data found:', data.length, 'rows');
    if (data.length > 0) {
      console.log('First dish:', data[0].name);
    }
  }
}

checkData();
