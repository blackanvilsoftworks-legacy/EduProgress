// src/api/supabase/client.js
import { createClient } from '@supabase/supabase-js'

// 1. Validamos que existan las variables de entorno
if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_KEY) {
    throw new Error(
        'Supabase URL y API Key no configuradas. Por favor revisa tu archivo .env'
    )
}

// 2. Creamos y exportamos el cliente
export const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_KEY,
    { auth: {
        // Opcional: Configuración adicional de autenticación
        persistSession: true, // Mantener sesión en localStorage
        autoRefreshToken: true
        },
        db: {
        schema: 'public' // Esquema por defecto
        }
    }
)

// 3. (Opcional) Exportamos helpers útiles
//export const tables = {
//  students: 'students',
//  subjects: 'subjects',
  // ...agrega aquí todas tus tablas
// }