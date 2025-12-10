import React from 'react';
import { ShoppingBag, MessageCircle, Music2, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative flex flex-col items-center gap-12 pt-12 pb-0 mb-24 overflow-hidden px-4 md:px-12">
        
        {/* Footer Card */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100 w-full max-w-[1440px] z-10">
            <div className="flex flex-col md:flex-row justify-between gap-12">
               {/* Left Brand Area */}
               <div className="max-w-md">
                  <div className="flex items-center gap-2 mb-6">
                    <ShoppingBag className="w-6 h-6" />
                    <span className="text-xl font-bold tracking-tight">UniTrade</span>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed mb-8 max-w-sm">
                    Horem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus.
                  </p>
                  
                  {/* Social Icons */}
                  <div className="flex gap-4">
                     {/* X (Twitter) */}
                     <div className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                            <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                        </svg>
                     </div>
                     {/* WhatsApp */}
                     <div className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer">
                        <MessageCircle size={20} />
                     </div>
                     {/* TikTok */}
                     <div className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer">
                        <Music2 size={20} />
                     </div>
                     {/* Instagram */}
                     <div className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer">
                        <Instagram size={20} />
                     </div>
                  </div>
               </div>
    
               {/* Right Links Area */}
               <div className="flex gap-16 md:gap-32 pr-0 md:pr-12">
                  <div>
                    <h4 className="font-bold mb-6 text-sm">Beli</h4>
                    <ul className="space-y-4 text-xs text-gray-500">
                       <li className="hover:text-black cursor-pointer">Makanan</li>
                       <li className="hover:text-black cursor-pointer">Minuman</li>
                       <li className="hover:text-black cursor-pointer">Pakaian</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-6 text-sm">Jual</h4>
                    <ul className="space-y-4 text-xs text-gray-500">
                       <li className="hover:text-black cursor-pointer">Daftar Toko</li>
                    </ul>
                  </div>
               </div>
            </div>
            
            {/* Bottom Footer Line */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-400">
               <p>© 2025 UniTrade. All right reserved.</p>
               <div className="flex gap-6">
                 <span className="hover:text-black cursor-pointer">Privacy Policy</span>
                 <span className="hover:text-black cursor-pointer">Terms of Service</span>
                 <span className="hover:text-black cursor-pointer">Cookies Settings</span>
               </div>
            </div>
        </div>

        {/* Large Gradient Text Background */}
        <div className="mt-12 w-full text-center pointer-events-none select-none">
            <h1 className="text-[120px] md:text-[200px] lg:text-[280px] font-bold text-transparent bg-clip-text bg-gradient-to-b from-gray-100 to-white/0 leading-none tracking-tight">
                UniTrade
            </h1>
        </div>

    </footer>
  );
};

export default Footer;
