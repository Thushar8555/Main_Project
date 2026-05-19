import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { User, LogIn } from 'lucide-react'; 

const Landingpage = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setIsLoggedIn(!!sessionStorage.getItem("token"));
  }, []);

  const scrollToNext = (index) => {
    const nextSection = index + 1;
    const sections = containerRef.current.querySelectorAll('section');
    if (sections[nextSection]) {
      sections[nextSection].scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sections = useMemo(() => [
    {
      id: 'hero',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070',
      tag: 'Exclusive Access',
      title: 'Discover Your Haven',
      desc: 'Connect with premium properties curated for your lifestyle.',
      btnText: 'Start Exploring',
      action: () => navigate('/view-all'),
      overlay: 'bg-slate-950/40'
    },
    {
      id: 'investment',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070',
      tag: 'Smart Investing',
      title: 'Built for Growth',
      desc: 'Our data-driven insights help you find properties with the highest ROI.',
      overlay: 'bg-indigo-950/50'
    },
    {
      id: 'contact',
      image: 'https://images.unsplash.com/photo-1600607687940-47a0f925901e?q=80&w=2070',
      tag: 'Personalized Support',
      title: 'Ready to Move?',
      desc: 'Our experts are available 24/7 to guide you through the closing process.',
      btnText: 'Contact Agent',
      action: () => navigate('/contact'),
      overlay: 'bg-emerald-950/40'
    }
  ], [navigate]);

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans">
      
      {/* NEW PROFILE NAVIGATION UI */}
      <nav className="fixed top-6 right-6 z-[100] flex items-center gap-4">
        {isLoggedIn ? (
          <Link 
            to="/profile" 
            className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-2xl text-white hover:bg-white hover:text-slate-900 transition-all duration-500 group"
          >
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100">Member</span>
              <span className="text-sm font-black tracking-tight">My Profile</span>
            </div>
            <div className="bg-white/20 p-2 rounded-xl group-hover:bg-slate-900/10">
                <User size={20} />
            </div>
          </Link>
        ) : (
          <Link 
            to="/auth" 
            className="flex items-center gap-2 bg-indigo-600 px-6 py-3 rounded-2xl text-white font-bold hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 transition-all active:scale-95"
          >
            <LogIn size={18} />
            Login
          </Link>
        )}
      </nav>
      {/* --------------------------------- */}

      {/*  Container */}
      <main 
        ref={containerRef}
        className="snap-y snap-mandatory h-screen overflow-y-scroll scroll-smooth no-scrollbar"
      >
        {sections.map((section, index) => (
          <section
            key={section.id}
            className="relative h-screen w-full snap-start flex items-center justify-center bg-fixed bg-center bg-cover"
            style={{ backgroundImage: `url('${section.image}')` }}
          >
            <div className={`absolute inset-0 ${section.overlay}`} />

            <div className="relative z-10 text-center text-white px-6 max-w-4xl">
              <span className="inline-block px-4 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-widest mb-6">
                {section.tag}
              </span>
              <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none animate-in fade-in slide-in-from-bottom-8 duration-1000">
                {section.title}
              </h2>
              <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto font-light">
                {section.desc}
              </p>

              {section.action && (
                <button
                  onClick={section.action}
                  className="bg-white text-slate-950 px-10 py-4 rounded-2xl font-black text-lg hover:bg-indigo-600 hover:text-white transition-all duration-500 shadow-xl shadow-white/10 active:scale-95"
                >
                  {section.btnText}
                </button>
              )}
            </div>

            {/* Scroll Indicator */}
            {index < sections.length - 1 && (
              <div 
                onClick={() => scrollToNext(index)}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 cursor-pointer animate-bounce group"
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 group-hover:text-white transition-colors">
                    Scroll
                  </span>
                  <svg 
                    width="40" 
                    height="40" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    className="stroke-white/40 stroke-[1] group-hover:stroke-white transition-colors"
                  >
                    <path d="M7 13l5 5 5-5M7 6l5 5 5-5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            )}
          </section>
        ))}
      </main>

      <ToastContainer position="bottom-right" theme="dark" />
    </div>
  );
};

export default Landingpage;