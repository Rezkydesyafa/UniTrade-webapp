import React from 'react';
import { categories } from '../../../data/mockData';

const Categories = () => {
  return (
    <section className="mx-4 md:mx-12">
      <div className="flex justify-between items-center mb-6">
         <h2 className="text-xl font-bold text-[#1A1A1A]">Produk dari Kategori</h2>
         <button className="text-sm text-gray-400 hover:text-[#1A1A1A] transition-colors font-medium">Lihat semua</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
         {categories.map((cat, idx) => (
           <div key={idx} className="border border-gray-100 rounded-2xl p-4 flex items-center gap-4 hover:border-gray-200 hover:shadow-sm transition-all duration-300 cursor-pointer bg-white group">
              <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:bg-gray-100`}>
                {cat.icon}
              </div>
              <div className="flex flex-col">
                <h4 className="font-bold text-sm text-[#1A1A1A] leading-tight group-hover:text-black">{cat.name}</h4>
                <p className="text-[11px] text-gray-400 mt-1 font-medium">{cat.sub}</p>
              </div>
           </div>
         ))}
      </div>
    </section>
  );
};

export default Categories;
