import React, { useEffect, useState } from 'react';
import { getAllPropertyAPI } from '../../../Services/allAPI';
import { server_url } from '../../../Services/server_Url';
import { Loader2, Search, ArrowUpDown, MapPin, Info, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function Forrent() {
  const [rentProperties, setRentProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchKey, setSearchKey] = useState("");
  const [sortOrder, setSortOrder] = useState("lowToHigh");

  useEffect(() => {
    getRentProperties();
  }, []);

  const getRentProperties = async () => {
    try {
      const token = sessionStorage.getItem("token");
      if (token) {
        const reqHeader = { "Authorization": `Bearer ${token}` };
        const result = await getAllPropertyAPI(reqHeader);

        if (result.status === 200) {
          const filtered = result.data.filter(item => item.listingType === "For Rent" || item.listingType === "rent");
          setRentProperties(filtered);
        }
      }
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const processedProperties = [...rentProperties]
    .filter(item =>
      item.propertyTitle?.toLowerCase().includes(searchKey.toLowerCase()) ||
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
        <Loader2 className="animate-spin text-blue-500 mb-4" size={48} />
        <p className="text-blue-500/50 font-black tracking-[0.3em] uppercase text-xs">Initializing Database</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/*  Header  */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-12 bg-blue-600 rounded-full"></div>
              <p className="text-blue-500 font-black tracking-[0.2em] uppercase text-xs">Available Units</p>
            </div>
            <h1 className="text-5xl md:text-6xl font-black italic uppercase tracking-tighter text-white">
              Properties <span className="text-transparent stroke-blue-500" style={{ WebkitTextStroke: '1px #3b82f6' }}>for Rent</span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="relative group w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input
                type="text"
                placeholder="SEARCH RESIDENCES..."
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/10 pl-12 pr-4 py-4 rounded-2xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all font-bold text-sm tracking-widest placeholder:text-slate-700"
              />
            </div>

            {/* Sort */}
            <div className="bg-slate-900/50 border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-4 w-full sm:w-auto">
              <ArrowUpDown size={18} className="text-blue-500" />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="bg-transparent font-black text-xs uppercase tracking-widest outline-none cursor-pointer text-white"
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

        {/*  Grid Section  */}
        {processedProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {processedProperties.map((property) => (
              <div key={property._id} className="group relative bg-slate-900/40 rounded-[2.5rem] border border-white/5 overflow-hidden hover:border-blue-500/50 transition-all duration-500 shadow-2xl">

                {/* Image Container */}
                <div className="relative h-72 overflow-hidden">
                  <div className="absolute top-5 left-5 z-10 bg-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                    Premium
                  </div>
                  <img
                    src={property.uploadImg?.[0] ? `${server_url}/uploads/${property.uploadImg[0]}` : "https://via.placeholder.com/600x400"}
                    alt={property.propertyTitle}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-80" />
                </div>

                <div className="p-8 relative -mt-12 bg-gradient-to-b from-transparent to-slate-900/90 backdrop-blur-md rounded-t-[2.5rem]">
                  <div className="flex items-center gap-2 text-blue-400 mb-3">
                    <MapPin size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">{property.location || "Global Sector"}</span>
                  </div>

                  <h3 className="text-2xl font-black text-white mb-2 uppercase italic tracking-tight group-hover:text-blue-400 transition-colors">
                    {property.propertyTitle}
                  </h3>

                  <p className="text-slate-400 text-xs leading-relaxed mb-8 line-clamp-2 font-medium">
                    {property.discription || "Advanced residential unit equipped with modern amenities and structural integrity."}
                  </p>

                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    <div>
                      <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Monthly Cost</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-white">₹{property.price?.toLocaleString()}</span>
                        <span className="text-blue-500 text-[10px] font-black uppercase">/mo</span>
                      </div>
                    </div>

                    <Link
                      to={`/property/${property._id}`}
                      className="flex items-center justify-center bg-white text-black p-4 rounded-2xl group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95"
                    >
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-slate-900/20 rounded-[3rem] border-2 border-dashed border-white/5">
            <Info className="mx-auto text-slate-700 mb-4" size={48} />
            <h2 className="text-xl font-black text-slate-500 uppercase tracking-widest">No Matches Found in Database</h2>
            <p className="text-slate-600 text-sm mt-2 font-bold italic">Adjust search parameters and retry.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 pb-10 flex justify-center">
        <p className="text-[10px] text-slate-800 font-black tracking-[0.5em] uppercase"></p>
      </div>
    </div>
  );
}

export default Forrent;