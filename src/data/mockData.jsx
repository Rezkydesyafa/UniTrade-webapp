import { 
  Utensils, 
  Coffee, 
  Palette, 
  Briefcase, 
  Footprints, 
  Monitor, 
  User, 
  Shirt 
} from 'lucide-react';

export const categories = [
  { name: "Makanan", icon: <Utensils size={20} className="text-orange-500" />, sub: "Segar" },
  { name: "Minuman", icon: <Coffee size={20} className="text-orange-500" />, sub: "Sehat" },
  { name: "Makeup", icon: <Palette size={20} className="text-pink-500" />, sub: "Cantik" },
  { name: "Tas Selempang", icon: <Briefcase size={20} className="text-red-500" />, sub: "Pria" },
  { name: "Sepatu", icon: <Footprints size={20} className="text-blue-500" />, sub: "Olahraga" },
  { name: "Elektronik", icon: <Monitor size={20} className="text-purple-500" />, sub: "Rumah tangga" },
  { name: "Jasa", icon: <User size={20} className="text-blue-500" />, sub: "20000 Produk" },
  { name: "Pakaian", icon: <Shirt size={20} className="text-red-500" />, sub: "Anak muda" },
];

export const products = [
  { id: 1, name: "Tahu goreng", shop: "Sleman", price: "Rp 20.000", rating: 5.0, img: "/images/tahu_goreng.png" },
  { id: 2, name: "Burger", shop: "Sleman", price: "Rp 30.000", rating: 5.0, img: "/images/burger.png" },
  { id: 3, name: "Ramen", shop: "Sleman", price: "Rp 20.000", rating: 5.0, img: "/images/ramen.png" },
  { id: 4, name: "Dimsum", shop: "Sleman", price: "Rp 30.000", rating: 5.0, img: "/images/dimsum.png" },
  { id: 5, name: "Kue Pukis", shop: "Sleman", price: "Rp 20.000", rating: 5.0, img: "/images/kue_pukis.png" },
  { id: 6, name: "Tahu goreng", shop: "Sleman", price: "Rp 20.000", rating: 5.0, img: "/images/tahu_goreng.png" },
  { id: 7, name: "Burger", shop: "Sleman", price: "Rp 30.000", rating: 5.0, img: "/images/burger.png" },
  { id: 8, name: "Ramen", shop: "Sleman", price: "Rp 20.000", rating: 5.0, img: "/images/ramen.png" },
  { id: 9, name: "Dimsum", shop: "Sleman", price: "Rp 30.000", rating: 5.0, img: "/images/dimsum.png" },
  { id: 10, name: "Kue Pukis", shop: "Sleman", price: "Rp 20.000", rating: 5.0, img: "/images/kue_pukis.png" },
  { id: 11, name: "Tahu goreng", shop: "Sleman", price: "Rp 20.000", rating: 5.0, img: "/images/tahu_goreng.png" },
  { id: 12, name: "Burger", shop: "Sleman", price: "Rp 30.000", rating: 5.0, img: "/images/burger.png" },
  { id: 13, name: "Ramen", shop: "Sleman", price: "Rp 20.000", rating: 5.0, img: "/images/ramen.png" },
  { id: 14, name: "Dimsum", shop: "Sleman", price: "Rp 30.000", rating: 5.0, img: "/images/dimsum.png" },
  { id: 15, name: "Kue Pukis", shop: "Sleman", price: "Rp 20.000", rating: 5.0, img: "/images/kue_pukis.png" },
];
