// contexts/AuthContext.jsx
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null);
    const [adminData, setAdminData] = useState(null);

    const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    
    if (data?.user) {
        // Verificar si es admin
        const { data: adminData } = await supabase
            .from('admins')
            .select('*')
            .eq('email', email)
            .single();
    
        setUser(data.user);
    
        if (adminData) {
            setRole('admin');
            setAdminData(adminData);
        } else {
            setRole('student');
        }
    }
    return { data, error };
    };

    const value = { user, role, adminData, login };
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}