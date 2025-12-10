import React from 'react';
import { ArrowUpRight, ShoppingBag, Zap } from 'lucide-react';
import Umbrella3D from './Umbrella3D';

const Hero = () => {
  return (
    <section className="flex flex-col lg:flex-row justify-center gap-[29px] w-full max-w-[1440px] mx-auto px-4 md:px-8">
      
      {/* --- Left Column (999px) --- */}
      <div className="w-full lg:w-[999px] flex flex-col gap-[29px]">
        
        {/* Top: Sneaker Card (999x402) */}
        <div className="relative group overflow-hidden rounded-[40px] shadow-sm h-[340px] md:h-[402px] w-full">
           <img 
            src="/images/hero-picture.jpg" 
            alt="images hero"    
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent p-10 flex flex-col justify-end">
             <span className="text-white/80 text-sm font-medium tracking-wide mb-1">Koleksi Eksklusif</span>
             <h2 className="text-white text-4xl md:text-5xl font-bold mb-6">Ekspresikan Gaya Unikmu</h2>
             <button className="px-8 py-3 rounded-full border border-white/40 text-white backdrop-blur-md hover:bg-white hover:text-black transition-all duration-300 w-fit font-medium">
                Belanja Sekarang
             </button>
          </div>
        </div>

        {/* Bottom Row (Height 173px) */}
        <div className="flex flex-col md:flex-row gap-[29px] h-auto md:h-[173px]">
           {/* Banana (475x173) */}
           <div className="bg-white rounded-[40px] p-6 relative group hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 shadow-sm border border-gray-100 flex items-center justify-center w-full md:w-[475px] h-[173px]">
               <div className="absolute top-6 left-6 z-10">
                   {/* Dotted lines or decoration */}
               </div>
               <img 
                 src="/images/hero-picture-02.jpg" 
                 alt="Banana" 
                 className="w-[160px] object-contain group-hover:-translate-y-2 transition-transform duration-500" 
               />
               <div className="absolute bottom-6 left-6 text-left z-10">
                  <h3 className="text-xl font-bold text-[#1A1A1A]">Buah Segar</h3>
                  <p className="text-gray-400 text-[10px] mt-0.5">Langsung dari Petani</p>
               </div>
           </div>

           {/* Chair (495x173) */}
           <div className="bg-white rounded-[40px] p-6 relative group hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 shadow-sm border border-gray-100 flex items-center justify-center w-full md:w-[495px] h-[173px]">
               <div className="absolute top-6 right-6 z-10">
                  <button className="w-10 h-10 border border-black/10 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300">
                     <ArrowUpRight size={18} />
                  </button>
               </div>
               <img 
                 src="images/hero-picture-03.png" 
                 alt="Chair" 
                 className="w-[140px] object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-lg" 
               />
               <div className="absolute top-1/2 -translate-y-1/2 right-6 md:right-auto md:left-[55%] text-left">
                  <h3 className="text-xl font-bold text-[#1A1A1A]">Interior Modern</h3>
                  <p className="text-gray-400 text-[10px] mt-0.5">Sentuhan Elegan</p>
               </div>
           </div>
        </div>

      </div>

      {/* --- Right Column (348px) --- */}
      <div className="w-full lg:w-[348px] flex flex-col gap-[29px]">
        
        {/* Top: Pink Umbrella (348x132) */}
        <div className="bg-[#FF007A] relative overflow-hidden rounded-[40px] h-[180px] md:h-[132px] flex-shrink-0 group shadow-sm z-0 w-full">
           {/* 3D Background/Element */}
           <div className="absolute inset-0 z-0">
              <Umbrella3D />
           </div>
           
           {/* Decorative Top Left Circles */}
           <div className="absolute top-6 left-6 flex gap-2 z-10 pointer-events-none">
               <div className="w-3 h-3 rounded-full bg-white/30 border border-white/50"></div>
               <div className="w-3 h-3 rounded-full bg-cyan-400 border border-white/20"></div>
               <div className="w-3 h-3 rounded-full bg-green-400 border border-white/20"></div>
           </div>

           <div className="absolute top-6 right-6 z-10">
               <button className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-md">
                   <ArrowUpRight size={18} />
               </button>
           </div>
           
           <div className="absolute bottom-6 left-6 z-10 pointer-events-none">
              <p className="text-white/80 text-[10px] mb-0.5">Siap Setiap Saat</p>
              <h3 className="text-white text-3xl font-bold tracking-tight">Payung</h3>
           </div>
        </div>

        {/* Bottom: Lamp (348x443) */}
        <div className="bg-gray-100 rounded-[40px] relative overflow-hidden group shadow-sm w-full h-[400px] md:h-[443px]">
           <img 
             src="images/hero-picture-04.png" 
             alt="Lamp" 
             className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
           />
           
            <div className="absolute top-6 right-6 z-10">
               <button className="w-10 h-10 bg-white/60 backdrop-blur-md text-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300">
                   <ArrowUpRight size={18} />
               </button>
           </div>
           
            <div className="absolute bottom-6 right-6 z-10">
               <button className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-all shadow-lg">
                   <Zap size={18} fill="white" />
               </button>
           </div>

           <div className="absolute bottom-16 right-8 text-right p-6">
       
           </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;
