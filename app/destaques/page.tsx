"use client"; 

import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Importação necessária para o redirecionamento

const featuredProducts = [
  { id: 1, name: "Bota Texana Escamada Preto Masculina", price: "270,00", image: "/bota-preta.png" },
  { id: 2, name: "Jeans Feminino Cheyenne", price: "650,00", image: "/kit-roupa.png" },
  { id: 3, name: "Chapéu Pralana Arena Felt Cinza", price: "320,00", image: "/chapeu-cinza.png" },
  { id: 4, name: "M2 Relaxed Stretch Legacy Boot Cut Jean", price: "949,00", image: "/jeans.png" },
];

export default function HighlightsPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const router = useRouter(); // Inicialização do roteador

  // A função handleCheckout deve ficar dentro do componente para acessar o router e o state
  const handleCheckout = () => {
    setIsCartOpen(false);
    router.push('/checkout2');
  };

  return (
    <div className="min-h-screen bg-[#8a583c] text-[#2d1b0d] font-sans">
      <Head>
        <title>Destaques da Semana | Bravus Country</title>
      </Head>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-[#2d1b0d] px-8 py-3 flex items-center justify-between shadow-lg">
        <div className="flex-1 hidden md:flex gap-10 text-[14px] font-bold tracking-[0.25em] uppercase text-[#D4C3A1]">
          <Link href="/login" className="hover:opacity-70 transition-opacity">Entrar</Link>
          <Link href="/produtos" className="hover:opacity-70 transition-opacity">Produtos</Link>
          <Link href="/destaques" className="hover:opacity-70 transition-opacity">Destaque</Link>
        </div>

        <div className="flex justify-center">
          <img src="/logo.png" alt="Bravus Country" className="h-12 md:h-14 object-contain" />
        </div>

        <div className="flex-1 flex items-center justify-end gap-10">
          <div className="hidden md:flex gap-10 text-[14px] font-bold tracking-[0.25em] uppercase text-[#D4C3A1]">
            <Link href="/categorias" className="hover:opacity-70 transition-opacity">Categorias</Link>
            <Link href="/sobre" className="hover:opacity-70 transition-opacity">Sobre</Link>
          </div>
          
          <div className="flex items-center gap-6 border-l border-[#D4C3A1]/30 pl-8 text-[#D4C3A1]">
            <SearchIcon />
            <UserIcon />
            <button onClick={() => setIsCartOpen(true)} className="hover:text-white transition">
              <CartIcon />
            </button>
          </div>
        </div>
      </nav>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="max-w-7xl mx-auto pt-44 pb-20 px-6">
        <div className="text-center mb-16 text-white">
          <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-widest mb-4">
            Destaques da Semana
          </h1>
          <p className="text-lg opacity-90">Confira os destaques da semana com diversas promoções.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-xl flex flex-col group">
              <div className="aspect-[4/5] overflow-hidden bg-gray-100">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-bold text-[13px] uppercase leading-tight mb-2 min-h-[40px]">{product.name}</h3>
                <p className="text-[#8a583c] font-black text-2xl mb-4">R$ {product.price}</p>
                <button 
                  onClick={() => setIsCartOpen(true)}
                  className="w-full bg-[#5c110e] hover:bg-[#3d0b09] text-white py-3 rounded-lg flex items-center justify-center gap-2 font-bold text-[11px] uppercase transition"
                >
                  Adicionar ao Carrinho <CartIconMini />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* CARRINHO LATERAL */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            <div className="p-6 flex items-center justify-between border-b">
              <h2 className="text-2xl font-bold uppercase">Meu Carrinho</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-3xl">&times;</button>
            </div>
            <div className="flex-grow p-6 overflow-y-auto">
              <div className="flex gap-4 bg-[#f9f9f9] p-4 rounded-3xl">
                <img src="/chapeu-cinza.png" className="w-20 h-20 rounded-2xl object-cover bg-white" alt="Produto" />
                <div className="flex-grow">
                  <h4 className="font-bold text-[#2d1b0d]">Chapéu Pralana Arena</h4>
                  <p className="font-bold text-[#8a583c]">R$ 320,00</p>
                </div>
              </div>
            </div>
            <div className="p-8 border-t bg-white space-y-4">
              <div className="flex justify-between text-xl font-bold uppercase">
                <span>Total</span>
                <span>R$ 320,00</span>
              </div>
              <button 
                onClick={handleCheckout} 
                className="w-full bg-[#2d1b0d] hover:bg-[#3d1a0a] text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] transition-all shadow-lg active:scale-[0.98]"
              >
                Finalizar Compra
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-[#2d1b0d] py-10 text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] text-[#d4c3a1]/40">
          © 2026 Bravus Country Vintage
        </p>
      </footer>
    </div>
  );
}

// ÍCONES (Mantidos como estavam)
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);
const UserIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
);
const CartIconMini = () => (
  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2z" /></svg>
);
const CartIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);