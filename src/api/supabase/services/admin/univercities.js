// api/supabase/services/admin/universities.js
import { supabase } from '../client';

export const createUniversity = async (universityData) => {
    // Verificar rol antes de realizar la operación
    const { data: { user } } = await supabase.auth.getUser();
    const { data: student } = await supabase
        .from('students')
        .select('is_admin')
        .eq('id', user.id)
        .single();

    if (!student?.is_admin) throw new Error('No autorizado');

    return supabase
        .from('universities')
        .insert(universityData)
        .select();
};