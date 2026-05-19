import React, { useEffect, useState } from 'react';
import { getAllPropertyAPI } from '../../../Services/allAPI';
import { server_url } from '../../../Services/server_Url';
import { Loader2, Search, ArrowUpDown, MapPin, ArrowRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

function Forsell() {
  const [sellProperties, setSellProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchKey, setSearchKey] = useState("");
  const [sortOrder, setSortOrder] = useState("lowToHigh");

  useEffect(() => {
    getSellProperties();
  }, []);

  const getSellProperties = async () => {
    try {
      const token = sessionStorage.getItem("token");
      if (token) {
        const reqHeader = { "Authorization": `Bearer ${token}` };
        const result = await getAllPropertyAPI(reqHeader);

        if (result.status === 200) {
          const filtered = result.data.filter(item => item.listingType === "sale" || item.listingType === "For Sale");
          setSellProperties(filtered);
        }
      }
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const processedProperties = [...sellProperties]
    .filter(item =>
      item.propertyTitle.toLowerCase().includes(searchKey.toLowerCase()) ||
      item.discription?.toLowerCase().includes(searchKey.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "lowToHigh") return a.price - b.price;
      if (sortOrder === "highToLow") return b.price - a.price;
      return 0;
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-blue-500 mb-4" size={50} />
        <p className="text-blue-400 text-xs font-black tracking-[0.4em] uppercase animate-pulse">Syncing Database</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* --- Dynamic Header Section --- */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-12 bg-blue-600 rounded-full"></div>
              <p className="text-blue-500 font-black tracking-[0.2em] uppercase text-xs">Available Units</p>
            </div>
            <h1 className="text-5xl md:text-6xl font-black italic uppercase tracking-tighter text-white">
              Properties <span className="text-transparent stroke-blue-500" style={{ WebkitTextStroke: '1px #3b82f6' }}>for Sell</span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-5">
            {/* Search Input */}
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-400 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Find property..."
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                className="pl-12 pr-6 py-4 w-full sm:w-72 bg-slate-900/40 border border-white/5 rounded-2xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all font-bold text-sm tracking-wide text-white placeholder:text-slate-700"
              />
            </div>

            {/* Sort Logic */}
            <div className="bg-slate-900/40 border border-white/5 px-6 py-4 rounded-2xl flex items-center gap-4 hover:border-blue-500/30 transition-all">
              <ArrowUpDown size={16} className="text-blue-500" />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="bg-transparent font-black text-[10px] uppercase tracking-widest outline-none cursor-pointer text-white"
              >
                <option className="bg-slate-900" value="lowToHigh">
                  Price: Low to High
                </option>

                <option className="bg-slate-900" value="highToLow">
                  Price: High to Low
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Property */}
        {processedProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {processedProperties.map((property) => (
              <div key={property._id} className="group relative bg-slate-900/20 border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-blue-500/40 transition-all duration-500 shadow-2xl">

                {/* Header */}
                <div className="relative h-72 overflow-hidden">
                  <div className="absolute top-6 left-6 z-10 flex gap-2">
                    <span className="bg-[#020617]/60 backdrop-blur-md text-white border border-white/10 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter">
                      Verified
                    </span>
                  </div>

                  <img
                    src={property.uploadImg?.[0] ? `${server_url}/uploads/${property.uploadImg[0]}` : "https://via.placeholder.com/600x400"}
                    alt={property.propertyTitle}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />
                </div>

                {/* Information Body */}
                <div className="p-8 relative -mt-12 bg-slate-900/80 backdrop-blur-xl rounded-t-[2.5rem] border-t border-white/5">
                  <div className="flex items-center gap-2 text-blue-500 mb-4">
                    <MapPin size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">{property.location}</span>
                  </div>

                  <h3 className="text-2xl font-black text-white mb-3 uppercase italic tracking-tighter group-hover:text-blue-400 transition-colors">
                    {property.propertyTitle}
                  </h3>

                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 font-medium mb-8">
                    {property.discription || "Luxury living defined by sophisticated design and premium amenities."}
                  </p>

                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    <div>
                      <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Asset Value</p>
                      <p className="text-2xl font-black text-white">₹{property.price?.toLocaleString()}</p>
                    </div>

                    <Link
                      to={`/property/${property._id}`}
                      className="h-12 w-12 flex items-center justify-center bg-white text-black rounded-2xl hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-xl active:scale-90"
                    >
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 bg-slate-900/10 rounded-[3rem] border border-dashed border-white/5">
            <Home className="text-slate-700 mb-4" size={40} />
            <h2 className="text-xl font-black text-slate-500 uppercase tracking-widest">No listings available</h2>
            <p className="text-slate-600 text-sm mt-2 italic">Try refining your search parameters.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 pb-12 opacity-20">
        <div className="h-[1px] w-full bg-white/10 mb-4"></div>
        <p className="text-[9px] font-black uppercase tracking-[1em] text-center"></p>
      </div>
    </div>
  );
}

export default Forsell;