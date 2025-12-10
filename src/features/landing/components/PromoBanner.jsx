import React from 'react';

const PromoBanner = () => {
  return (
    <section className="bg-[#1A1A1A] rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row min-h-[500px] w-full max-w-[1440px] mx-auto">
      
      {/* Left Content (Text) */}
      <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Tingkatkan Gaya <br/> Profesional Anda
        </h2>
        <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8 max-w-md">
          Temukan koleksi eksklusif untuk penampilan yang elegan dan percaya diri. 
          Kualitas terbaik untuk menunjang karir dan gaya hidup modern Anda.
        </p>
        <button className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors w-fit">
          Belanja Sekarang
        </button>
      </div>

      {/* Right Content (Image & Animation) */}
      <div className="w-full md:w-1/2 relative h-[400px] md:h-auto overflow-hidden">
         {/* Main Image */}
         <img 
            src="/images/footer-picture.png" 
            alt="Professional Style"
            className="w-full h-full object-cover"
         />
         
         {/* Circular Text Animation Overlay */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[450px] md:h-[450px] pointer-events-none flex items-center justify-center">
            <div className="w-full h-full animate-[spin_12s_linear_infinite]">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path 
                  id="circlePath" 
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" 
                  fill="transparent"
                />
              </svg>
            </div>
         </div>
      </div>

    </section>
  );
};

export default PromoBanner;
