const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://oqygofffkxuxovnntvpf.supabase.co';
const supabaseKey = 'sb_publishable_Dq52ozrlepeNe0Z9IE0Oow_yalnJPV0';

const supabase = createClient(supabaseUrl, supabaseKey);

async function obtenerEstudiantes() {
    const { data, error } = await supabase
        .from('estudiantes')
        .select('*');

    if (error) {
        console.log('Error:', error);
        return;
    }

    console.log('Datos:', data);
}

obtenerEstudiantes();