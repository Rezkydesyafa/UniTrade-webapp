import React from 'react';
import { products } from '../../../data/mockData';
import { Heart, Star, MapPin } from 'lucide-react';

const ProductGrid = () => {
  return (
    <section className="mx-4 md:mx-12">
      <div className="flex justify-between items-center mb-6">
         <h2 className="text-xl font-bold text-[#1A1A1A]">Kualitas Terbaik</h2>
         <button className="text-sm text-gray-400 hover:text-[#1A1A1A] transition-colors font-medium">Lihat Semua</button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-4 md:gap-x-6">
        {products.map((item) => (
          <div key={item.id} className="group bg-white rounded-[1.25rem] border border-[#D9D9D9] hover:border-gray-400 hover:shadow-md transition-all duration-300 p-2 h-[253px] flex flex-col cursor-pointer relative">
            
            {/* Image Container - Fixed height ~133px per spec */}
            <div className="relative w-full h-[133px] flex-shrink-0 overflow-hidden rounded-[12px] bg-gray-50 mb-3">
               <img 
                  src={item.img} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
               />
               <button className="absolute top-2 right-2 p-1.5 bg-white/60 backdrop-blur-sm rounded-full text-gray-600 hover:text-red-500 hover:bg-white transition-all opacity-0 group-hover:opacity-100">
                 <Heart size={14} />
               </button>
            </div>

            {/* Content */}
            <div className="px-1 flex flex-col flex-1 pb-1">
               <h3 className="font-bold text-[#1A1A1A] text-[16px] leading-[24px] mb-0.5 line-clamp-1">{item.name}</h3>
               
               <div className="flex items-center gap-1 text-gray-400 mb-1">
                  <MapPin size={12} className="text-gray-400" />
                  <span className="text-[12px] font-light font-['Urbanist']">Sleman</span>
               </div>
               
               <div className="mt-auto flex items-center justify-between">
                  <span className="font-bold text-[16px] text-[#1A1A1A] leading-[24px]">{item.price}</span>
                  <div className="flex items-center gap-1">
                     <Star size={14} className="fill-orange-400 text-orange-400" />
                     <span className="text-[12px] text-gray-400 font-normal">{item.rating}</span>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
