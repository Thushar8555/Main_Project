import React, { useEffect, useState } from 'react';
import { server_url } from "../../Services/server_Url";
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Trash2, CheckCircle, XCircle, MapPin, Eye, Zap } from 'lucide-react';
import {
    getPendingPropertiesAPI,
    updatePropertyStatusAPI,
    getApprovedPropertiesAPI,
    adminDeletePropertyAPI
} from "../../Services/allAPI";

function AdminControl() {
    const [pendingProperties, setPendingProperties] = useState([]);
    const [approvedProperties, setApprovedProperties] = useState([]);

    useEffect(() => {
        getPendingItems();
        getApprovedItems();
        const interval = setInterval(() => {
            getPendingItems();
            getApprovedItems();
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const getPendingItems = async () => {
        const token = sessionStorage.getItem("token");
        if (token) {
            const reqHeader = { "Authorization": `Bearer ${token}` };
            try {
                const result = await getPendingPropertiesAPI(reqHeader);
                if (result.status === 200) setPendingProperties(result.data);
            } catch (err) { console.log(err); }
        }
    };

    const getApprovedItems = async () => {
        const token = sessionStorage.getItem("token");
        if (token) {
            const reqHeader = { "Authorization": `Bearer ${token}` };
            try {
                const result = await getApprovedPropertiesAPI(reqHeader);
                if (result.status === 200) setApprovedProperties(result.data);
            } catch (err) { console.log(err); }
        }
    };

    const handleStatusUpdate = async (id, status) => {
        const token = sessionStorage.getItem("token");
        if (token) {
            const reqHeader = { "Authorization": `Bearer ${token}` };
            try {
                const result = await updatePropertyStatusAPI(id, { status }, reqHeader);
                if (result.status === 200) {
                    getPendingItems();
                    getApprovedItems();
                }
            } catch (err) { console.log(err); }
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Permanent deletion requested. Proceed?")) return;
        const token = sessionStorage.getItem("token");
        if (token) {
            const reqHeader = { "Authorization": `Bearer ${token}` };
            try {
                const result = await adminDeletePropertyAPI(id, reqHeader);
                if (result.status === 200) getApprovedItems();
            } catch (err) { console.log(err); }
        }
    };

    return (
        <div className="p-8 bg-[#020617] min-h-screen text-slate-100 pt-24 selection:bg-blue-500/30">
            <div className="max-w-7xl mx-auto">

                {/* --- DASHBOARD HEADER --- */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-[0.4em] mb-2">
                            <ShieldCheck size={14} />
                            <span>Central Admin Authority</span>
                        </div>
                        <h1 className="text-5xl font-black italic tracking-tighter uppercase">
                            System <span className="text-transparent" style={{ WebkitTextStroke: '1px #3b82f6' }}>Dashboard</span>
                        </h1>
                    </div>

                    <div className="flex gap-4">
                        <div className="bg-slate-900 border border-white/5 p-4 rounded-2xl min-w-[140px]">
                            <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-1">Queue</p>
                            <p className="text-2xl font-black text-yellow-500 italic">{pendingProperties.length}</p>
                        </div>
                        <div className="bg-slate-900 border border-white/5 p-4 rounded-2xl min-w-[140px]">
                            <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-1">Live Assets</p>
                            <p className="text-2xl font-black text-blue-500 italic">{approvedProperties.length}</p>
                        </div>
                    </div>
                </div>


                {/* SECTION: PENDING QUEUE    */}

                <section className="mb-20">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-px flex-grow bg-gradient-to-r from-transparent to-yellow-500/20"></div>
                        <h2 className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-yellow-500 italic">
                            <Clock size={18} /> Verification Required
                        </h2>
                        <div className="h-px flex-grow bg-gradient-to-l from-transparent to-yellow-500/20"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {pendingProperties.length > 0 ? (
                            pendingProperties.map((property) => (
                                <div key={property._id} className="bg-slate-900/60 border border-yellow-500/10 rounded-[2rem] overflow-hidden group hover:border-yellow-500/40 transition-all duration-500">
                                    <div className="relative h-48 overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                                        <img className="w-full h-full object-cover" src={property.uploadImg?.[0] ? `${server_url}/uploads/${property.uploadImg[0]}` : "https://via.placeholder.com/500"} alt="" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent opacity-80"></div>
                                        <span className="absolute bottom-4 left-6 text-[9px] font-black bg-yellow-500 text-black px-3 py-1 rounded-full uppercase tracking-tighter italic">Pending Review</span>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-lg font-black uppercase tracking-tight text-white leading-none truncate pr-4">{property.propertyTitle}</h3>
                                            <span className="text-blue-400 font-bold text-sm">₹{property.price?.toLocaleString()}</span>
                                        </div>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-6 truncate">{property.mail}</p>

                                        <div className="grid grid-cols-2 gap-3">
                                            <button onClick={() => handleStatusUpdate(property._id, "approved")} className="flex items-center justify-center gap-2 bg-white text-black py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-green-500 hover:text-white transition-all">
                                                <CheckCircle size={14} /> Approve
                                            </button>
                                            <button onClick={() => handleStatusUpdate(property._id, "rejected")} className="flex items-center justify-center gap-2 bg-slate-800 text-slate-300 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all">
                                                <XCircle size={14} /> Reject
                                            </button>
                                            <Link to={`/property/${property._id}`} className="col-span-2 flex items-center justify-center gap-2 border border-white/5 text-slate-500 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:border-blue-500/30 hover:text-blue-400 transition-all">
                                                <Eye size={12} /> Full Analysis
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12 bg-slate-900/20 rounded-3xl border border-dashed border-white/5 text-slate-600 text-xs uppercase font-black tracking-widest">Queue Clear. No Pending Assets.</div>
                        )}
                    </div>
                </section>


                {/* SECTION: LIVE INVENTORY   */}

                <section>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-px flex-grow bg-gradient-to-r from-transparent to-blue-500/20"></div>
                        <h2 className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-blue-500 italic">
                            <Zap size={18} fill="currentColor" /> Live Asset Ledger
                        </h2>
                        <div className="h-px flex-grow bg-gradient-to-l from-transparent to-blue-500/20"></div>
                    </div>

                    <div className="overflow-x-auto rounded-3xl border border-white/5 bg-slate-900/30 backdrop-blur-sm">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-slate-500">
                                    <th className="px-8 py-6 italic">Property</th>
                                    <th className="px-6 py-6 italic">Uploader</th>
                                    <th className="px-6 py-6 italic">Location</th>
                                    <th className="px-6 py-6 italic">Valuation</th>
                                    <th className="px-8 py-6 text-right italic">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {approvedProperties.map((property) => (
                                    <tr key={property._id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <img className="w-12 h-12 rounded-lg object-cover grayscale group-hover:grayscale-0 transition-all" src={property.uploadImg?.[0] ? `${server_url}/uploads/${property.uploadImg[0]}` : "https://via.placeholder.com/500"} alt="" />
                                                <span className="text-sm font-black text-white uppercase tracking-tight">{property.propertyTitle}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-[10px] font-bold text-slate-500 uppercase">{property.mail}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2 text-slate-400">
                                                <MapPin size={12} className="text-blue-500" />
                                                <span className="text-[10px] font-black uppercase">{property.location}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 font-black text-blue-400 italic">₹{property.price?.toLocaleString()}</td>
                                        <td className="px-8 py-5 text-right">
                                            <div className="flex justify-end gap-3">
                                                <Link to={`/property/${property._id}`} className="p-2.5 bg-slate-800 text-slate-400 rounded-lg hover:text-white transition-colors">
                                                    <Eye size={16} />
                                                </Link>
                                                <button onClick={() => handleDelete(property._id)} className="p-2.5 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default AdminControl;