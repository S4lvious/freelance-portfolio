import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Loader, LogOut, Calendar, Mail, Phone, Clock } from 'lucide-react';

const AdminDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const checkUser = async () => {
            const { data } = await supabase.auth.getUser();
            if (!data.user) {
                navigate('/admin/login');
            } else {
                setUser(data.user);
                fetchAppointments();
            }
        };

        checkUser();
    }, [navigate]);

    const fetchAppointments = async () => {
        const { data, error } = await supabase
            .from('appointments')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching appointments:', error);
        } else {
            setAppointments(data);
        }
        setLoading(false);
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/admin/login');
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white p-6 md:p-12">
            <div className="container mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
                        Admin Dashboard
                    </h1>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded hover:bg-red-900/50 hover:text-red-400 transition-colors"
                    >
                        <LogOut size={18} /> Logout
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center p-20">
                        <Loader className="animate-spin text-neon-blue w-12 h-12" />
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {appointments.length === 0 ? (
                            <p className="text-slate-500 text-center">No appointments found.</p>
                        ) : (
                            appointments.map(app => (
                                <div key={app.id} className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-neon-blue/40 transition-all">
                                    <div className="flex flex-col md:flex-row justify-between mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-white">{app.name}</h3>
                                            <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                                                <Mail size={14} /> {app.email}
                                                {app.phone && <><span className="text-slate-600">|</span> <Phone size={14} /> {app.phone}</>}
                                            </div>
                                        </div>
                                        <div className="mt-4 md:mt-0 text-right">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-neon-purple/20 text-neon-purple text-sm font-medium">
                                                <Calendar size={14} /> {new Date(app.date).toLocaleDateString()}
                                                <Clock size={14} /> {new Date(app.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                            <p className="text-xs text-slate-500 mt-2">
                                                Booked: {new Date(app.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    {app.message && (
                                        <div className="mt-4 p-4 bg-slate-900/50 rounded-lg text-slate-300 text-sm">
                                            “{app.message}”
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
