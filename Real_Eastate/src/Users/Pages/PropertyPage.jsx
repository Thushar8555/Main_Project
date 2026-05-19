import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAPropertyAPI } from '../../../Services/allAPI';
import { server_url } from '../../../Services/server_Url';
import { MapPin, Bed, Bath, Move, Phone, Mail, Heart, Share2, ShieldCheck, ChevronLeft, Zap } from 'lucide-react';

const PropertyPage = () => {
    const { id } = useParams();
    const [property, setProperty] = useState(null);

    useEffect(() => {
        fetchPropertyDetails();
        window.scrollTo(0, 0);
    }, [id]);

    const fetchPropertyDetails = async () => {
        try {
            const result = await getAPropertyAPI(id);
            if (result.status === 200) {
                setProperty(result.data);
            }
        } catch (err) {
            console.log("Error fetching property:", err);
        }
    };

    if (!property) {
        return (
            <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center">
                <div className="w-16 h-16 border-2 border-dashed border-blue-500 rounded-full animate-spin mb-4"></div>
                <p className="text-blue-500 font-black uppercase tracking-[0.3em] text-[10px]">Synchronizing Data...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#020617] text-slate-100 pt-32 pb-20 px-6 selection:bg-blue-500/30">
            <div className="max-w-7xl mx-auto">
                
                {/* --- Top Navigation Bar --- */}
                <div className="flex items-center justify-between mb-12">
                    <Link to="/view-all" className="group flex items-center gap-2 text-slate-500 hover:text-white transition-all">
                        <div className="p-2 bg-slate-900 border border-white/5 rounded-xl group-hover:border-blue-500/50">
                            <ChevronLeft size={18} />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest">Back to Fleet</span>
                    </Link>
                    {/* <div className="flex gap-3">
                        <button className="p-3 bg-slate-900 border border-white/5 rounded-xl text-slate-400 hover:text-blue-400 transition-all">
                            <Share2 size={18} />
                        </button>
                        <button className="p-3 bg-slate-900 border border-white/5 rounded-xl text-slate-400 hover:text-red-500 transition-all">
                            <Heart size={18} />
                        </button>
                    </div> */}
                </div>

                {/* --- Hero Header Section --- */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12 items-end">
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="px-3 py-1 bg-blue-600/10 border border-blue-500/20 text-blue-500 text-[9px] font-black uppercase tracking-widest rounded-full">Premium Asset</span>
                            <span className="text-slate-600 text-[9px] font-black uppercase tracking-widest">ID: {property._id?.slice(-8)}</span>
                        </div>
                        <h1 className="text-6xl font-black text-white uppercase italic tracking-tighter leading-none">
                            {property.propertyTitle}
                        </h1>
                        <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-tight">
                            <MapPin size={16} className="text-blue-500" />
                            <span>{property.location}</span>
                        </div>
                    </div>
                    <div className="lg:col-span-1 lg:text-right">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">Market Value</p>
                        <p className="text-5xl font-black text-white">₹{property.price?.toLocaleString('en-IN')}</p>
                    </div>
                </div>

                {/* --- Cyber Image Gallery --- */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[550px] mb-16">
                    <div className="md:col-span-2 h-full overflow-hidden rounded-[3rem] border border-white/5 group relative">
                        <img
                            src={property.uploadImg?.[0] ? `${server_url}/uploads/${property.uploadImg[0]}` : "https://via.placeholder.com/800x600"}
                            alt="Primary"
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                        />
                        <div className="absolute top-6 left-6 p-3 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10">
                            <Zap size={20} className="text-blue-500" />
                        </div>
                    </div>
                    <div className="md:col-span-1 grid grid-rows-2 gap-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="overflow-hidden rounded-[2.5rem] border border-white/5 bg-slate-900 group">
                                <img
                                    src={property.uploadImg?.[i] ? `${server_url}/uploads/${property.uploadImg[i]}` : "https://via.placeholder.com/400x300"}
                                    alt="Detail"
                                    className="w-full h-full object-cover opacity-40 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="md:col-span-1 overflow-hidden rounded-[2.5rem] border border-white/5 bg-slate-900 relative group">
                        <img
                            src={property.uploadImg?.[3] ? `${server_url}/uploads/${property.uploadImg[3]}` : "https://via.placeholder.com/400x300"}
                            alt="Final"
                            className="w-full h-full object-cover opacity-40 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity">
                             <span className="text-[10px] font-black uppercase tracking-widest bg-white text-black px-4 py-2 rounded-full">Expand Grid</span>
                        </div>
                    </div>
                </div>

                {/* --- Split Content Layout --- */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    
                    {/* Specifications & Description */}
                    <div className="lg:col-span-2 space-y-16">
                        
                        {/* High-Tech Specs */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { icon: <Bed />, label: 'Units', val: property.bedroom, unit: 'BHK' },
                                { icon: <Bath />, label: 'Facilities', val: property.bathroom, unit: 'BATH' },
                                { icon: <Move />, label: 'Footprint', val: property.sqft, unit: 'SQFT' },
                                { icon: <ShieldCheck />, label: 'Status', val: 'Active', unit: 'VERIFIED' }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-slate-900/40 border border-white/5 p-8 rounded-[2rem] hover:bg-slate-900/60 transition-all group">
                                    <div className="text-blue-500 mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">{item.label}</p>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-2xl font-black text-white">{item.val}</span>
                                        <span className="text-[8px] font-bold text-blue-500/60 uppercase">{item.unit}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Description Console */}
                        <div className="space-y-6">
                            <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">
                                Core <span className="text-transparent" style={{ WebkitTextStroke: '1px #3b82f6' }}>Intelligence</span>
                            </h3>
                            <div className="bg-slate-900/20 border border-white/5 p-10 rounded-[3rem] relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <ShieldCheck size={120} />
                                </div>
                                <p className="text-slate-400 text-lg leading-relaxed font-medium italic relative z-10">
                                    "{property.discription}"
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Action Console */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-32 space-y-6">
                            <div className="bg-slate-900 border border-white/10 rounded-[3rem] p-10 shadow-2xl relative">
                                <div className="absolute -top-4 -right-4 bg-blue-600 text-white p-3 rounded-2xl rotate-12 shadow-xl">
                                    <Zap size={20} fill="currentColor" />
                                </div>
                                
                                <div className="mb-10 text-center">
                                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-700 rounded-3xl mx-auto flex items-center justify-center text-3xl font-black text-white italic mb-4 shadow-lg shadow-blue-500/20">
                                        {property.propertyTitle?.charAt(0)}
                                    </div>
                                    <h4 className="text-xl font-black text-white uppercase tracking-tight">Authorized Node</h4>
                                    <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest mt-1">Listing Controller</p>
                                </div>

                                <div className="space-y-4 mb-10">
                                    <div className="p-4 bg-slate-950/50 border border-white/5 rounded-2xl flex items-center gap-4">
                                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500"><Phone size={18}/></div>
                                        <div>
                                            <p className="text-[8px] font-black text-slate-500 uppercase">Comm Link</p>
                                            <p className="text-sm font-bold text-slate-200">{property.phonenumber || "+91 XXXXXXXXXX"}</p>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-slate-950/50 border border-white/5 rounded-2xl flex items-center gap-4">
                                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500"><Mail size={18}/></div>
                                        <div>
                                            <p className="text-[8px] font-black text-slate-500 uppercase">Direct Channel</p>
                                            <p className="text-sm font-bold text-slate-200 truncate w-40">{property.mail || "agent@protocol.com"}</p>
                                        </div>
                                    </div>
                                </div>

                                <button className="w-full bg-white text-black py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all shadow-xl mb-4">
                                    Establish Contact
                                </button>
                                <p className="text-center text-[8px] font-bold text-slate-600 uppercase tracking-widest"></p>
                            </div>

                            {/* Trust Badge */}
                            {/* <div className="bg-blue-500/5 border border-blue-500/10 p-6 rounded-2xl flex items-start gap-4">
                                <ShieldCheck className="text-blue-500 shrink-0" size={20} />
                                <p className="text-[9px] font-bold text-blue-300/50 leading-relaxed uppercase">
                                
                                </p>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyPage;