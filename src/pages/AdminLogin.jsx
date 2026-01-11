import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Loader } from 'lucide-react';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;
            navigate('/admin/dashboard');
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-6">
            <div className="w-full max-w-md p-8 bg-slate-800 rounded-2xl border border-slate-700 shadow-lg">
                <h2 className="text-2xl font-bold mb-6 text-center text-neon-blue">Admin Access</h2>
                {error && (
                    <div className="mb-4 p-3 bg-red-500/20 text-red-300 rounded text-sm text-center">
                        {error}
                    </div>
                )}
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 rounded bg-slate-900 border border-slate-700 text-white focus:ring-2 focus:ring-neon-blue outline-none"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 rounded bg-slate-900 border border-slate-700 text-white focus:ring-2 focus:ring-neon-blue outline-none"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded font-bold bg-neon-blue hover:bg-blue-600 transition-colors disabled:opacity-50"
                    >
                        {loading ? <Loader className="animate-spin mx-auto" size={20} /> : 'Login'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
