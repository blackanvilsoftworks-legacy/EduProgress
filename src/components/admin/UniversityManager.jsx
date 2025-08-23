// components/admin/UniversityManager.jsx
import { useState } from 'react';
import { createUniversity } from '../../api/supabase/services/admin/universities';

export default function UniversityManager() {
    const [formData, setFormData] = useState({ name: '', address: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data, error } = await createUniversity(formData);
            if (error) throw error;
            alert('Universidad creada exitosamente');
        } catch (error) {
            alert(`Error: ${error.message}`);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Gestión de Universidades</h2>
            <input 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Nombre de la universidad"
                required
            />
            <button type="submit">Crear Universidad</button>
        </form>
    );
}