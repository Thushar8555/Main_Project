import React, { useEffect, useState } from 'react';
import { Camera, Bed, Bath, Maximize, Phone, Mail, Tag, Zap, ShieldCheck, Trash2, MapPin } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import { addPropertyAPI } from '../../../Services/allAPI';

function Propertyuploadpage() {
  const [propertyDetails, setPropertyDetails] = useState({
    listingType: "",
    uploadImg: [],
    propertyTitle: "",
    bedroom: "",
    bathroom: "",
    sqft: "",
    price: "",
    location: "",
    discription: "",
    phonenumber: "",
    mail: ""
  });

  const [displayName, setDisplayName] = useState("User");

  useEffect(() => {
    const userData = sessionStorage.getItem("user");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      if (parsedUser.username) setDisplayName(parsedUser.username);
      if (parsedUser.email) {
        setPropertyDetails(prev => ({ ...prev, mail: parsedUser.email }));
      }
    }
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (propertyDetails.uploadImg.length >= 4) {
        toast.warning("Maximum 4 images allowed");
        return;
      }
      setPropertyDetails({
        ...propertyDetails,
        uploadImg: [...propertyDetails.uploadImg, file]
      });
    }
  };

  const removeImage = (index) => {
    const updatedImages = propertyDetails.uploadImg.filter((_, i) => i !== index);
    setPropertyDetails({ ...propertyDetails, uploadImg: updatedImages });
  };

  const handleUploadProperty = async () => {
    const { listingType, uploadImg, propertyTitle, bedroom, bathroom, sqft, price, location, discription, phonenumber, mail } = propertyDetails;

    if (uploadImg.length === 0 || !propertyTitle || !bedroom || !bathroom || !sqft || !price || !location || !discription || !phonenumber || !mail || !listingType) {
      toast.info("Please fill missing fields");
    } else {
      const token = sessionStorage.getItem("token");
      if (token) {
        const reqHeader = { "Authorization": `Bearer ${token}` };
        const reqBody = new FormData();
        for (let key in propertyDetails) {
          if (key !== 'uploadImg') {
            reqBody.append(key, propertyDetails[key]);
          } else {
            propertyDetails.uploadImg.forEach(item => reqBody.append("uploadImg", item));
          }
        }
        const result = await addPropertyAPI(reqBody, reqHeader);
        if (result.status === 200) {
          toast.success("Property Asset Deployed Successfully");
          handleResetForm();
        } else {
          toast.error("Deployment Failed");
        }
      }
    }
  };

  const handleResetForm = () => {
    setPropertyDetails({
      listingType: "",
      uploadImg: [],
      propertyTitle: "",
      bedroom: "",
      bathroom: "",
      sqft: "",
      price: "",
      discription: "",
      phonenumber: "",
      mail: "",
      location: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 pt-32 pb-20 px-6 selection:bg-blue-500/30">
      <div className="max-w-6xl mx-auto">
        
        {/*  Header Section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
            <Zap size={14} fill="currentColor" />
            <span>Asset Deployment Portal</span>
          </div>
          <h1 className="text-5xl font-black text-white uppercase italic tracking-tighter leading-none">
            Register <span className="text-transparent" style={{ WebkitTextStroke: '1px #3b82f6' }}>New Property</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 space-y-10">
            
            {/* Listing Type & Images */}
            <div className="bg-slate-900/40 border border-white/5 p-8 rounded-[2.5rem] space-y-8">
              <div>
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">Listing Protocol</h3>
                <div className="flex gap-6">
                  {['sale', 'rent'].map((type) => (
                    <label key={type} className={`flex-1 flex items-center justify-center gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${propertyDetails.listingType === type ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-950 border-white/5 text-slate-500 hover:border-blue-500/30'}`}>
                      <input type="radio" name="listing" value={type} checked={propertyDetails.listingType === type} onChange={(e) => setPropertyDetails({ ...propertyDetails, listingType: e.target.value })} className="hidden" />
                      <Tag size={16} />
                      <span className="text-[10px] font-black uppercase tracking-widest">For {type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Visual Data (Max 4)</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[0, 1, 2, 3].map((index) => (
                    <div key={index} className="relative h-32 rounded-2xl border-2 border-dashed border-white/5 bg-slate-950 flex flex-col items-center justify-center overflow-hidden group">
                      {propertyDetails.uploadImg[index] ? (
                        <>
                          <img src={URL.createObjectURL(propertyDetails.uploadImg[index])} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" alt="Preview" />
                          <button onClick={() => removeImage(index)} className="absolute top-2 right-2 p-1.5 bg-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={12} />
                          </button>
                        </>
                      ) : (
                        <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition-colors">
                          <Camera className="text-slate-700 group-hover:text-blue-500 mb-2" size={20} />
                          <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Upload Image</span>
                          <input onChange={handleImageUpload} type="file" className="hidden" accept="image/*" />
                        </label>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Details */}
            <div className="bg-slate-900/40 border border-white/5 p-8 rounded-[2.5rem] space-y-6">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Specifications</h3>
              
              <div className="space-y-4">
                <label className="block text-[10px] font-black text-blue-500 uppercase tracking-[0.2em]">Property Designation</label>
                <input value={propertyDetails.propertyTitle} onChange={e => setPropertyDetails({ ...propertyDetails, propertyTitle: e.target.value })} type="text" placeholder="E.G. SKYLINE PENTHOUSE" className="w-full bg-slate-950 border border-white/5 p-4 rounded-2xl outline-none focus:border-blue-500/50 transition-all font-bold text-white uppercase" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: <Bed size={16}/>, label: 'Units', key: 'bedroom', placeholder: '04' },
                  { icon: <Bath size={16}/>, label: 'Bath', key: 'bathroom', placeholder: '03' },
                  { icon: <Maximize size={16}/>, label: 'Sqft', key: 'sqft', placeholder: '2500' }
                ].map((item) => (
                  <div key={item.key}>
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{item.icon} {item.label}</label>
                    <input type="number" value={propertyDetails[item.key]} onChange={e => setPropertyDetails({ ...propertyDetails, [item.key]: e.target.value })} placeholder={item.placeholder} className="w-full bg-slate-950 border border-white/5 p-4 rounded-2xl outline-none focus:border-blue-500/50 transition-all font-bold text-white" />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Valuation (₹)</label>
                  <input value={propertyDetails.price} onChange={e => setPropertyDetails({ ...propertyDetails, price: e.target.value })} type="text" placeholder="95,00,000" className="w-full bg-slate-950 border border-white/5 p-4 rounded-2xl outline-none focus:border-blue-500/50 transition-all font-bold text-white" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Geo Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 text-blue-500" size={18} />
                    <input value={propertyDetails.location} onChange={e => setPropertyDetails({ ...propertyDetails, location: e.target.value })} type="text" placeholder="KOWDIAR, TVM" className="w-full bg-slate-950 border border-white/5 p-4 pl-12 rounded-2xl outline-none focus:border-blue-500/50 transition-all font-bold text-white uppercase" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Intelligence Brief (Description)</label>
                <textarea value={propertyDetails.discription} onChange={e => setPropertyDetails({ ...propertyDetails, discription: e.target.value })} rows="4" placeholder="DESCRIBE AMENITIES AND CORE FEATURES..." className="w-full bg-slate-950 border border-white/5 p-4 rounded-2xl outline-none focus:border-blue-500/50 transition-all font-bold text-slate-400 italic"></textarea>
              </div>
            </div>
          </div>

          {/* Sidebar Action Panel  */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="bg-slate-900 border border-white/10 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[80px] -mr-16 -mt-16"></div>
                
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-700 rounded-3xl mx-auto flex items-center justify-center text-3xl font-black text-white italic mb-4 shadow-lg shadow-blue-500/20">
                    {displayName.charAt(0)}
                  </div>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight">{displayName}</h4>
                  <span className="inline-block mt-2 px-3 py-1 bg-blue-600/10 border border-blue-500/20 text-blue-500 text-[8px] font-black uppercase tracking-widest rounded-full">Authorized Dealer</span>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="p-4 bg-slate-950 border border-white/5 rounded-2xl flex items-center gap-4">
                    <Phone className="text-blue-500" size={18} />
                    <input value={propertyDetails.phonenumber} onChange={e => setPropertyDetails({ ...propertyDetails, phonenumber: e.target.value })} type="tel" placeholder="+91 XXXXX" className="bg-transparent outline-none text-sm font-bold text-white w-full" />
                  </div>
                  <div className="p-4 bg-slate-950 border border-white/5 rounded-2xl flex items-center gap-4">
                    <Mail className="text-blue-500" size={18} />
                    <input value={propertyDetails.mail} onChange={e => setPropertyDetails({ ...propertyDetails, mail: e.target.value })} type="email" placeholder="agent@havenhub.com" className="bg-transparent outline-none text-sm font-bold text-white w-full" />
                  </div>
                </div>

                <div className="grid gap-4">
                  <button onClick={handleUploadProperty} className="w-full bg-white text-black py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all shadow-xl">
                    Publish Asset
                  </button>
                  <button onClick={handleResetForm} className="w-full bg-transparent border border-white/10 text-red-500 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-500/10 transition-all">
                    Reset Protocol
                  </button>
                </div>
              </div>

              <div className="bg-blue-500/5 border border-blue-500/10 p-6 rounded-2xl flex items-start gap-4">
                <ShieldCheck className="text-blue-500 shrink-0" size={20} />
                <p className="text-[9px] font-bold text-blue-300/40 leading-relaxed uppercase">
                  All asset submissions undergo a 24-hour verification process before appearing on the public ledger.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={3000} theme="dark" />
    </div>
  );
}

export default Propertyuploadpage;