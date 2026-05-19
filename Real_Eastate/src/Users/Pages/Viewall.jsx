import React, { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllPropertyAPI } from '../../../Services/allAPI';
import { server_url } from '../../../Services/server_Url';
import { MapPin, Search, Heart, Zap, Filter, ArrowUpRight } from 'lucide-react';

function Viewall() {
    const [token, setToken] = useState("");
    const [allProperty, setAllProperty] = useState([]);
    const [searchKey, setSearchKey] = useState("");
    const [sortType, setSortType] = useState("highToLow");
    const navigate = useNavigate();

    useEffect(() => {
        const userToken = sessionStorage.getItem("token");
        if (userToken) {
            setToken(userToken);
            getallProperty(userToken);

            const interval = setInterval(() => {
                getallProperty(userToken);
            }, 10000);

            return () => clearInterval(interval);
        }
    }, []);

    const getallProperty = async (token) => {
        try {
            const reqHeader = { Authorization: `Bearer ${token}` };
            const result = await getAllPropertyAPI(reqHeader);
            if (result.status === 200) {
                setAllProperty(result.data);
            }
        } catch (err) {
            console.error("Error fetching properties:", err);
        }
    };

    const processedProperties = useMemo(() => {
        const filtered = allProperty.filter((property) =>
            property.propertyTitle?.toLowerCase().includes(searchKey.toLowerCase()) ||
            property.discription?.toLowerCase().includes(searchKey.toLowerCase()) ||
            property.location?.toLowerCase().includes(searchKey.toLowerCase())
        );

        return [...filtered].sort((a, b) => {
            const priceA = Number(a.price) || 0;
            const priceB = Number(b.price) || 0;
            return sortType === "lowToHigh" ? priceA - priceB : priceB - priceA;
        });
    }, [allProperty, searchKey, sortType]);

    return (
        <div className="min-h-screen bg-[#020617] text-slate-100 pt-32 pb-20 px-6 selection:bg-blue-500/30">
            {token ? (
                <div className="max-w-7xl mx-auto">
                    
                    {/* --- Header & Search Module --- */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-[0.3em]">
                                <Zap size={14} fill="currentColor" />
                                <span>Global Asset Ledger</span>
                            </div>
                            <h1 className="text-6xl font-black text-white uppercase italic tracking-tighter leading-none">
                                Featured <span className="text-transparent" style={{ WebkitTextStroke: '1px #3b82f6' }}>Listings</span>
                            </h1>
                            <p className="text-slate-500 font-bold uppercase text-[11px] tracking-widest">
                                Displaying {processedProperties.length} Verified Properties
                            </p>
                        </div>

                        <div className="relative group">
                            <input
                                type="text"
                                placeholder="SEARCH LOCATION / ASSET..."
                                value={searchKey}
                                onChange={(e) => setSearchKey(e.target.value)}
                                className="w-full lg:w-96 pl-14 pr-6 py-5 bg-slate-900 border border-white/5 rounded-2xl outline-none focus:border-blue-500/50 transition-all font-bold text-xs tracking-widest uppercase placeholder:text-slate-700"
                            />
                            <Search className="absolute left-5 top-5 text-slate-700 group-focus-within:text-blue-500 transition-colors" size={20} />
                        </div>
                    </div>

                    {/* --- Filter Bar --- */}
                    <div className="flex flex-wrap items-center justify-between gap-6 mb-12 pb-8 border-b border-white/5">
                        <div className="flex gap-3">
                            <Link to="/view-all" className="px-6 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-600/20 transition-all">
                                All Assets
                            </Link>
                            <Link to="/sell" className="px-6 py-3 bg-slate-900 border border-white/5 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-blue-500/50 hover:text-white transition-all">
                                For Buy
                            </Link>
                            <Link to="/rent" className="px-6 py-3 bg-slate-900 border border-white/5 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-blue-500/50 hover:text-white transition-all">
                                For Rent
                            </Link>
                        </div>

                        <div className="flex items-center gap-4 bg-slate-900/50 px-6 py-3 rounded-2xl border border-white/5">
                            <Filter size={14} className="text-blue-500" />
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Sort:</span>
                            <select
                                value={sortType}
                                onChange={(e) => setSortType(e.target.value)}
                                className="bg-transparent font-black text-[10px] uppercase tracking-widest outline-none cursor-pointer text-white"
                            >
                                <option className="bg-slate-900" value="highToLow">Valuation: High</option>
                                <option className="bg-slate-900" value="lowToHigh">Valuation: Low</option>
                            </select>
                        </div>
                    </div>

                    {/* --- Property Grid --- */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {processedProperties.length > 0 ? (
                            processedProperties.map((property) => (
                                <div key={property._id} className="bg-slate-900/40 border border-white/5 rounded-[2.5rem] overflow-hidden group hover:border-blue-500/30 transition-all duration-500 flex flex-col">
                                    
                                    {/* Image Module */}
                                    <div className="relative h-72 overflow-hidden">
                                        <img
                                            src={property.uploadImg?.length > 0
                                                ? `${server_url}/uploads/${property.uploadImg[0]}`
                                                : "https://via.placeholder.com/400x300"}
                                            alt={property.propertyTitle}
                                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                                        />
                                        <div className="absolute top-5 left-5 px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-xl">
                                            <span className="text-[9px] font-black text-blue-500 uppercase tracking-[0.2em] italic">Verified Asset</span>
                                        </div>
                                        <button className="absolute top-5 right-5 w-10 h-10 bg-black/40 backdrop-blur-md text-white border border-white/10 rounded-xl flex items-center justify-center hover:text-red-500 transition-all">
                                            <Heart size={18} />
                                        </button>
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60"></div>
                                    </div>

                                    {/* Content Module */}
                                    <div className="p-8 flex flex-col flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-3xl font-black text-white italic tracking-tighter">
                                                ₹{Number(property.price).toLocaleString('en-IN')}
                                            </h3>
                                            <div className="text-[9px] font-black text-slate-700 bg-slate-950 px-3 py-1 rounded-lg border border-white/5 uppercase tracking-widest">
                                                ID-{property._id?.slice(-4)}
                                            </div>
                                        </div>

                                        <p className="text-lg font-black text-white uppercase tracking-tight line-clamp-1 mb-2 group-hover:text-blue-500 transition-colors">
                                            {property.propertyTitle}
                                        </p>

                                        <div className="flex items-center gap-2 text-slate-500 mb-4">
                                            <MapPin size={14} className="text-blue-500" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest">{property.location}</span>
                                        </div>

                                        <p className="text-slate-400 text-xs leading-relaxed font-medium italic line-clamp-2 mb-8 h-8">
                                            "{property.discription}"
                                        </p>

                                        {/* Spec Footer */}
                                        <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                                            <div className="flex gap-4">
                                                <div className="flex flex-col">
                                                    <span className="text-[8px] font-black text-slate-500 uppercase">Beds</span>
                                                    <span className="text-xs font-black text-white">{property.bedroom}</span>
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[8px] font-black text-slate-500 uppercase">Bath</span>
                                                    <span className="text-xs font-black text-white">{property.bathroom}</span>
                                                </div>
                                            </div>
                                            
                                            <Link
                                                to={`/property/${property._id}`}
                                                className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-xl"
                                            >
                                                Analyze <ArrowUpRight size={14} />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-32 bg-slate-900/20 rounded-[3rem] border border-dashed border-white/5">
                                <Search className="mx-auto text-slate-800 mb-4" size={48} />
                                <p className="text-slate-500 font-black uppercase tracking-widest text-xs">No assets match your current parameters.</p>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div className="min-h-[80vh] flex flex-col items-center justify-center">
                    <div className="bg-slate-900 border border-white/10 p-12 rounded-[3rem] text-center max-w-md shadow-2xl relative">
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 p-4 rounded-2xl shadow-xl">
                            <Zap size={24} fill="currentColor" />
                        </div>
                        <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-4 mt-4">Access Denied</h2>
                        <p className="text-slate-400 font-medium text-sm mb-10 leading-relaxed uppercase tracking-tight">
                            Identity verification required to access the global property ledger.
                        </p>
                        <button
                            onClick={() => navigate('/auth')}
                            className="w-full bg-white text-black py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all"
                        >
                            Authorize Account
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Viewall;