import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
import { server_url } from '../../../Services/server_Url';
import { deletePropertyAPI } from '../../../Services/allAPI';
import { LogOut, User, Mail, Plus, Trash2, Edit3, ArrowRight, Home, ShieldCheck } from 'lucide-react';

function Profile() {
    const [dp, setDp] = useState("")
    const [userName, setUserName] = useState("User")
    const [userProperties, setUserProperties] = useState([]);
    const [email, setEmail] = useState("")
    const navigate = useNavigate();

    useEffect(() => {
        if (sessionStorage.getItem("user")) {
            const user = JSON.parse(sessionStorage.getItem("user"));
            if (user.picture) setDp(user.picture);
            if (user.username) setUserName(user.username);
            if (user.email) setEmail(user.email);
        }
    }, []);

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        toast.success("Logged out successfully");
        setTimeout(() => navigate('/'), 1500);
    };

    useEffect(() => {
        const getMyProperties = async () => {
            const token = sessionStorage.getItem("token");
            if (token) {
                const reqHeader = {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                };
                try {
                    const response = await fetch("http://localhost:3000/get-my-properties", {
                        method: "GET",
                        headers: reqHeader
                    });
                    if (response.ok) {
                        const result = await response.json();
                        setUserProperties(result);
                    }
                } catch (error) {
                    console.error("Error:", error);
                }
            }
        };
        getMyProperties();
    }, []);

    const handleDeleteProperty = async (pid) => {
        const token = sessionStorage.getItem("token");
        if (token) {
            const reqHeader = {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            };
            if (window.confirm("Confirm deletion of this asset?")) {
                try {
                    const result = await deletePropertyAPI(pid, reqHeader);
                    if (result.status === 200) {
                        toast.success("Property removed successfully");
                        setUserProperties(userProperties.filter(item => item._id !== pid));
                    }
                } catch (err) {
                    console.log(err);
                }
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-slate-100 pt-32 pb-20 px-6 selection:bg-blue-500/30">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

                    {/* Left Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-8 backdrop-blur-xl sticky top-32">
                            <div className="relative flex justify-center mb-6">
                                <div className="p-1 rounded-full border-2 border-dashed border-blue-500/50 group hover:border-blue-500 transition-all">
                                    <img
                                        src={dp ? `${server_url}/uploads/${dp}` : "https://via.placeholder.com/150"}
                                        alt="Profile"
                                        className="w-32 h-32 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    />
                                </div>
                                <div className="absolute -bottom-2 bg-blue-600 text-white p-1.5 rounded-lg">
                                    <ShieldCheck size={16} />
                                </div>
                            </div>
                            
                            <div className="text-center space-y-1">
                                <h2 className="text-2xl font-black uppercase italic tracking-tighter text-white">{userName}</h2>
                                <p className="text-blue-500 font-black tracking-widest text-[9px] uppercase">Authorized Agent</p>
                            </div>

                            <div className="mt-10 pt-10 border-t border-white/5 space-y-4">
                                <button onClick={handleLogout} className="w-full py-4 px-4 bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-3">
                                    <LogOut size={16} /> Secure Logout
                                </button>
                            </div>
                        </div>
                    </div>

                    {/*  Right Content  */}
                    <div className="lg:col-span-3 space-y-10">

                        {/* Personal Information Form */}
                        <div className="bg-slate-900/20 border border-white/5 rounded-[3rem] p-10 overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <User size={120} />
                            </div>
                            
                            <h3 className="text-3xl font-black text-white mb-10 uppercase italic tracking-tighter">
                                Account <span className="text-transparent" style={{ WebkitTextStroke: '1px #3b82f6' }}>Details</span>
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Identity Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                                        <input type="text" value={userName} readOnly className="w-full pl-12 p-4 bg-slate-900 border border-white/5 rounded-2xl font-bold text-slate-300 outline-none" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Comm Channel</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                                        <input type="email" value={email} readOnly className="w-full pl-12 p-4 bg-slate-900 border border-white/5 rounded-2xl font-bold text-slate-300 outline-none" />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 flex justify-end">
                                <Link to="/edit" className="px-10 py-4 bg-white text-black rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all shadow-xl">
                                    Update Credentials
                                </Link>
                            </div>
                        </div>

                        {/* My Listings Section */}
                        <div className="space-y-6">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-2">
                                <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">
                                    My <span className="text-transparent" style={{ WebkitTextStroke: '1px #3b82f6' }}>Portfolio</span>
                                </h3>
                                <Link to="/Propertyuploadpage" className="flex items-center gap-3 px-6 py-3 bg-blue-600/10 border border-blue-500/30 text-blue-400 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">
                                    <Plus size={16} /> Initialize New Listing
                                </Link>
                            </div>

                            <div className="grid gap-6">
                                {userProperties.length > 0 ? (
                                    userProperties.map((property) => (
                                        <div key={property._id} className="group bg-slate-900/40 border border-white/5 rounded-[2.5rem] p-6 hover:border-blue-500/40 transition-all duration-500 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
                                            
                                            {/* Property Image Overlay */}
                                            <div className="relative shrink-0 overflow-hidden rounded-[2rem] h-40 w-full md:w-56">
                                                <img
                                                    src={property.uploadImg?.[0] ? `${server_url}/uploads/${property.uploadImg[0]}` : "https://via.placeholder.com/400x300"}
                                                    alt="Property"
                                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/80 to-transparent md:hidden" />
                                            </div>

                                            {/* Property Info */}
                                            <div className="flex-grow space-y-3">
                                                <span className="text-blue-500 font-black text-[9px] tracking-[0.3em] uppercase">Ref: {property._id?.slice(-8)}</span>
                                                <h4 className="text-xl font-black text-white uppercase italic tracking-tight">{property.propertyTitle}</h4>
                                                <p className="text-2xl font-black text-white">₹{property.price?.toLocaleString('en-IN')}</p>
                                                
                                                <div className="flex gap-4 opacity-60">
                                                    <span className="text-[10px] font-bold uppercase tracking-widest">{property.bedroom} BHK</span>
                                                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500">|</span>
                                                    <span className="text-[10px] font-bold uppercase tracking-widest">{property.sqft} SQFT</span>
                                                </div>
                                            </div>

                                            {/* Action Console */}
                                            <div className="flex items-center gap-3 w-full md:w-auto border-t md:border-t-0 md:border-l border-white/5 pt-6 md:pt-0 md:pl-8">
                                                <Link to={`/edit-property/${property._id}`} className="p-4 bg-slate-900 border border-white/10 rounded-2xl text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all">
                                                    <Edit3 size={20} />
                                                </Link>
                                                <button onClick={() => handleDeleteProperty(property._id)} className="p-4 bg-slate-900 border border-white/10 rounded-2xl text-slate-400 hover:text-red-500 hover:border-red-500/50 transition-all">
                                                    <Trash2 size={20} />
                                                </button>
                                                <Link to={`/property/${property._id}`} className="flex-grow md:flex-none p-4 bg-white text-black rounded-2xl hover:bg-blue-600 hover:text-white transition-all">
                                                    <ArrowRight size={20} />
                                                </Link>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-24 bg-slate-900/10 rounded-[3rem] border border-dashed border-white/5">
                                        <Home className="mx-auto text-slate-700 mb-4" size={48} />
                                        <p className="text-slate-500 font-black uppercase tracking-widest text-xs">Portfolio Empty</p>
                                        <p className="text-slate-600 text-xs mt-2 italic">Awaiting asset registration...</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer position="bottom-right" theme="dark" />
        </div>
    )
}

export default Profile