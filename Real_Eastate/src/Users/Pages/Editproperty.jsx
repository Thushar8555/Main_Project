import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Camera, Bed, Bath, Maximize, Phone, Mail, Tag, ArrowLeft, MapPin, AlignLeft, IndianRupee, Save, XCircle } from 'lucide-react';

function Editproperty() {
    const { id } = useParams();
    const navigate = useNavigate();
    const serverUrl = "http://localhost:3000";
    const fileInputRef = useRef(null);

    const [propertyData, setPropertyData] = useState({
        listingType: "For Sale",
        propertyTitle: "",
        bedroom: "",
        bathroom: "",
        sqft: "",
        price: "",
        location: "",
        discription: "",
        phonenumber: "",
        mail: "",
        uploadImg: [] 
    });

    const [previewImages, setPreviewImages] = useState([]); 
    const [newFiles, setNewFiles] = useState([]); 

    useEffect(() => {
        const fetchProperty = async () => {
            if (!id || id === "undefined") return;
            try {
                const response = await fetch(`${serverUrl}/view-property/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setPropertyData(data);
                }
            } catch (error) {
                console.error("Fetch error:", error);
            }
        };
        fetchProperty();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPropertyData({ ...propertyData, [name]: value });
    };

    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        setNewFiles(selectedFiles);
        const filePreviews = selectedFiles.map(file => URL.createObjectURL(file));
        setPreviewImages(filePreviews);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.keys(propertyData).forEach(key => {
            if (key !== 'uploadImg' && key !== '_id' && key !== '__v') {
                formData.append(key, propertyData[key]);
            }
        });
        if (newFiles.length > 0) {
            newFiles.forEach((file) => formData.append("uploadImg", file));
        }

        try {
            const token = sessionStorage.getItem("token");
            const response = await fetch(`${serverUrl}/edit-property/${id}`, {
                method: "PUT",
                headers: { "Authorization": `Bearer ${token}` },
                body: formData
            });

            if (response.ok) {
                alert("Property updated successfully!");
                navigate('/profile');
            }
        } catch (error) {
            console.error("Update error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-slate-100 font-sans pb-20">
            {/* Top Navigation Bar  */}
            <div className="sticky top-0 z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <button
                        onClick={() => navigate(-1)}
                        className="group flex items-center gap-2 text-slate-400 hover:text-blue-400 font-medium transition-all"
                    >
                        <div className="p-2 rounded-full group-hover:bg-blue-500/10 transition-colors">
                            <ArrowLeft size={18} />
                        </div>
                        Back
                    </button>
                    <div className="text-center">
                        <h1 className="text-lg font-black text-white tracking-tight uppercase italic">Edit Property</h1>
                        <p className="text-[10px] text-blue-500 font-bold tracking-[0.2em]"></p>
                    </div>
                    <div className="w-20"></div>
                </div>
            </div>

            <main className="max-w-6xl mx-auto mt-10 px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left Column */}
                    <div className="lg:col-span-8 space-y-8">
                        
                        {/* Status Section */}
                        <section className="bg-slate-900/50 rounded-[2.5rem] p-8 border border-white/5 backdrop-blur-sm shadow-2xl">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.3)] text-white rounded-2xl">
                                    <Tag size={22} />
                                </div>
                                <h2 className="text-xl font-black italic uppercase tracking-wider">Classification</h2>
                            </div>
                            
                            <div className="flex p-2 bg-black/40 rounded-3xl w-fit border border-white/5">
                                {["For Sale", "For Rent"].map((type) => (
                                    <label key={type} className={`
                                        flex items-center gap-2 px-8 py-3 rounded-2xl cursor-pointer transition-all duration-500
                                        ${propertyData.listingType === type ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}
                                    `}>
                                        <input
                                            type="radio" name="listingType" value={type}
                                            checked={propertyData.listingType === type}
                                            onChange={handleChange} className="hidden"
                                        />
                                        <span className="font-black text-xs uppercase tracking-widest">{type}</span>
                                    </label>
                                ))}
                            </div>
                        </section>

                        {/*  Media Section  */}
                        <section className="bg-slate-900/50 rounded-[2.5rem] p-8 border border-white/5 backdrop-blur-sm shadow-2xl">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-blue-600 text-white rounded-2xl">
                                        <Camera size={22} />
                                    </div>
                                    <h2 className="text-xl font-black italic uppercase tracking-wider">Visual Assets</h2>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                                {(previewImages.length > 0 ? previewImages : propertyData.uploadImg).map((img, idx) => (
                                    <div key={idx} className="group relative aspect-square rounded-[1.5rem] overflow-hidden border-2 border-white/5 hover:border-blue-500 transition-all duration-500 shadow-xl">
                                        <img 
                                            src={previewImages.length > 0 ? img : `${serverUrl}/uploads/${img}`} 
                                            alt="property" 
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                ))}

                                <label className="aspect-square flex flex-col items-center justify-center bg-black/40 border-2 border-dashed border-white/10 rounded-[1.5rem] cursor-pointer hover:bg-blue-600/10 hover:border-blue-500 transition-all group">
                                    <div className="p-4 bg-slate-800 text-blue-500 group-hover:bg-blue-600 group-hover:text-white rounded-full transition-all shadow-lg">
                                        <Camera size={28} />
                                    </div>
                                    <p className="mt-3 text-[10px] font-black uppercase text-slate-500 group-hover:text-blue-400 tracking-tighter">Add Vision</p>
                                    <input ref={fileInputRef} type="file" multiple className="hidden" accept="image/*" onChange={handleFileChange} />
                                </label>
                            </div>
                        </section>

                        {/* Detailed Data */}
                        <section className="bg-slate-900/50 rounded-[2.5rem] p-8 border border-white/5 backdrop-blur-sm shadow-2xl space-y-8">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-blue-600 text-white rounded-2xl">
                                    <AlignLeft size={22} />
                                </div>
                                <h2 className="text-xl font-black italic uppercase tracking-wider">Property Specifications</h2>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                <div className="group">
                                    <label className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-2 ml-2 block">Property Title</label>
                                    <input name="propertyTitle" value={propertyData.propertyTitle} onChange={handleChange} type="text" className="w-full px-6 py-5 bg-black/40 border border-white/5 rounded-2xl focus:bg-slate-800 focus:border-blue-500 outline-none transition-all font-bold text-white placeholder:text-slate-700" placeholder="ENTER TITLE..." />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {[
                                        { name: 'bedroom', icon: Bed, label: 'Beds' },
                                        { name: 'bathroom', icon: Bath, label: 'Baths' },
                                        { name: 'sqft', icon: Maximize, label: 'Area Sq.Ft' }
                                    ].map((field) => (
                                        <div key={field.name} className="relative group">
                                            <label className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-2 ml-2 block">{field.label}</label>
                                            <field.icon className="absolute left-5 top-[52px] text-slate-500 group-focus-within:text-blue-500 transition-colors" size={20} />
                                            <input name={field.name} value={propertyData[field.name]} onChange={handleChange} type="number" className="w-full pl-14 pr-6 py-5 bg-black/40 border border-white/5 rounded-2xl focus:bg-slate-800 focus:border-blue-500 outline-none font-bold text-white transition-all" />
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="relative group">
                                        <label className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-2 ml-2 block">Price Tag (INR)</label>
                                        <IndianRupee className="absolute left-5 top-[52px] text-blue-500" size={20} />
                                        <input name="price" value={propertyData.price} onChange={handleChange} type="text" className="w-full pl-14 pr-6 py-5 bg-black/40 border border-white/5 rounded-2xl focus:bg-slate-800 focus:border-blue-500 outline-none font-black text-blue-400 transition-all shadow-[inset_0_0_20px_rgba(37,99,235,0.05)]" />
                                    </div>
                                    <div className="relative group">
                                        <label className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-2 ml-2 block">Global Positioning</label>
                                        <MapPin className="absolute left-5 top-[52px] text-slate-500" size={20} />
                                        <input name="location" value={propertyData.location} onChange={handleChange} type="text" className="w-full pl-14 pr-6 py-5 bg-black/40 border border-white/5 rounded-2xl focus:bg-slate-800 focus:border-blue-500 outline-none font-bold text-white transition-all" />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-2 ml-2 block">Intelligence Description</label>
                                    <textarea name="discription" value={propertyData.discription} onChange={handleChange} rows="5" className="w-full px-6 py-5 bg-black/40 border border-white/5 rounded-2xl focus:bg-slate-800 focus:border-blue-500 outline-none transition-all font-medium leading-relaxed text-slate-300" placeholder="Type property specifics..."></textarea>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit space-y-6">
                        
                        <div className="bg-gradient-to-br from-blue-600 to-indigo-900 rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(37,99,235,0.2)] border border-white/10 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-white/20 transition-all duration-700" />
                            
                            <h2 className="text-xl font-black italic uppercase mb-8 flex items-center gap-2">
                                <Phone size={22} className="text-white" />
                                Contact Nodes
                            </h2>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest opacity-70">Secured Phone</p>
                                    <div className="flex items-center gap-3 text-white font-bold bg-white/10 p-4 rounded-xl border border-white/5">
                                        <Phone size={18} className="text-blue-200" />
                                        <input name="phonenumber" value={propertyData.phonenumber} onChange={handleChange} type="tel" className="bg-transparent border-none focus:ring-0 p-0 text-white w-full placeholder:text-blue-300" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest opacity-70">Verified Email</p>
                                    <div className="flex items-center gap-3 text-blue-100 font-bold p-4 rounded-xl bg-black/20">
                                        <Mail size={18} className="text-blue-200" />
                                        <span className="truncate">{propertyData.mail}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="grid grid-cols-1 gap-4">
                            <button
                                onClick={handleUpdate}
                                className="group flex items-center justify-center gap-3 w-full bg-white text-black font-black py-6 rounded-[1.8rem] hover:bg-blue-500 hover:text-white transition-all duration-500 shadow-2xl active:scale-95 uppercase tracking-widest text-sm"
                            >
                                <Save size={20} className="group-hover:rotate-12 transition-transform" />
                                Synchronize Data
                            </button>

                            <button
                                onClick={() => navigate(-1)}
                                className="flex items-center justify-center gap-3 w-full bg-slate-900 text-slate-400 font-black py-6 rounded-[1.8rem] border border-white/5 hover:bg-red-600/10 hover:text-red-500 hover:border-red-500 transition-all duration-500 active:scale-95 uppercase tracking-widest text-sm"
                            >
                                <XCircle size={20} />
                                Terminate Process
                            </button>
                        </div>
                        
                        {/* <div className="p-6 bg-blue-500/5 rounded-3xl border border-blue-500/10">
                            <p className="text-center text-[10px] text-slate-500 font-black uppercase tracking-tighter leading-tight">
                                System Notice: All modifications are logged and pushed to main server upon synchronization.
                            </p>
                        </div> */}
                    </div>

                </div>
            </main>
        </div>
    );
}

export default Editproperty;