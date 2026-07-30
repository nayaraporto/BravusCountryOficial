"use client"; // Esta linha corrige o erro de Build/Runtime

import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Importação necessária para redirecionamento

// Simulação de dados dos produtos
const products = [
  { id: 1, name: "Camisa Country", price: 159.90, image: "/camisa.png", category: "Vestuário" },
  { id: 2, name: "Chapéu Cowboy Premium", price: 249.90, image: "/chapeu.png", category: "Acessórios" },
  { id: 3, name: "Bota Country Couro", price: 449.90, image: "/bota.png", category: "Calçados" },
  { id: 4, name: "Jaqueta Jeans Country", price: 289.90, image: "/jaqueta.png", category: "Vestuário" },
];

export default function ProductsPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const router = useRouter(); // Inicializa o hook de navegação

  const handleCheckout = () => {
    // Fecha o carrinho e navega para o checkout
    setIsCartOpen(false);
    router.push('/checkout');
  };

  return (
    <div className="min-h-screen bg-[#fdf2e9] text-[#2d1b0d] font-sans">
      <Head>
        <title>Produtos | Bravus Country</title>
      </Head>

      {/* Navbar Padrão Bravus */}
      <nav className="fixed top-0 w-full z-50 bg-[#2d1b0d] px-8 py-3 flex items-center justify-between shadow-lg">
        {/* Links Esquerda */}
        <div className="flex-1 hidden md:flex gap-10 text-[14px] font-bold tracking-[0.25em] uppercase text-[#D4C3A1]">
          <Link href="/login" className="hover:opacity-70 transition-opacity">Entrar</Link>
          <Link href="/produtos" className="hover:opacity-70 transition-opacity">Produtos</Link>
          <Link href="/destaques" className="hover:opacity-70 transition-opacity">Destaque</Link>
        </div>

        {/* Logo Central */}
        <div className="flex justify-center">
          <img 
            src="/logo.png" 
            alt="Bravus Country" 
            className="h-12 md:h-14 object-contain" 
          />
        </div>

        {/* Links Direita e Ícones */}
        <div className="flex-1 flex items-center justify-end gap-10">
          <div className="hidden md:flex gap-10 text-[14px] font-bold tracking-[0.25em] uppercase text-[#D4C3A1]">
            <Link href="/categorias" className="hover:opacity-70 transition-opacity">Categorias</Link>
            <Link href="/sobre" className="hover:opacity-70 transition-opacity">Sobre</Link>
          </div>
          
          <div className="flex items-center gap-6 border-l border-[#D4C3A1]/30 pl-8 text-[#D4C3A1]">
            <SearchIcon />
            <UserIcon />
            <div onClick={() => setIsCartOpen(true)} className="cursor-pointer">
              <CartIcon />
            </div>
          </div>
        </div>
      </nav>

      {/* Grid de Produtos */}
      <main className="max-w-7xl mx-auto pt-32 pb-20 px-6">
        <div className="text-center mb-12">
          <h1 className="text-[#5c110e] text-4xl md:text-6xl font-serif font-bold uppercase tracking-tighter">Nossos Produtos</h1>
          <p className="text-[#2d1b0d]/70 font-medium">Confira nossa coleção completa de moda country</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-[2rem] p-4 shadow-sm border border-[#2d1b0d]/5 flex flex-col group transition-all hover:shadow-xl">
              <div className="aspect-square bg-[#f3f3f3] rounded-[1.5rem] overflow-hidden mb-4">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="px-2 flex-grow">
                <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
                <p className="text-[#a67c52] font-bold mb-4 uppercase">R$ {product.price.toFixed(2).replace('.', ',')}</p>
              </div>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="w-full bg-[#2d1b0d] hover:bg-[#5c110e] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-colors"
              >
                Adicionar ao Carrinho
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Carrinho Lateral */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          
          {/* Painel Lateral */}
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 flex items-center justify-between border-b">
              <h2 className="font-serif text-2xl font-bold uppercase">Meu Carrinho</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-2xl text-gray-400 hover:text-black">&times;</button>
            </div>

            {/* Conteúdo do Carrinho */}
            <div className="flex-grow p-6 overflow-y-auto">
              {/* Exemplo de Item (Deveria vir de um estado de cartItems) */}
              <div className="flex gap-4 bg-[#f9f9f9] p-4 rounded-3xl relative mb-4">
                <img src="/chapeu.png" className="w-20 h-20 rounded-2xl object-cover bg-white" alt="Produto" />
                <div className="flex-grow">
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Acessórios</span>
                  <h4 className="font-bold text-[#2d1b0d] block">Chapéu Cowboy Premium</h4>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 border rounded-lg px-2 py-1 bg-white">
                      <button className="text-gray-400">-</button>
                      <span className="text-xs font-bold w-4 text-center">1</span>
                      <button className="text-gray-400">+</button>
                    </div>
                    <span className="font-bold text-[#8a583c]">R$ 249,90</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Resumo e Botão Finalizar */}
            <div className="p-8 border-t bg-white space-y-4">
              <div className="space-y-2 text-gray-600 font-medium">
                <div className="flex justify-between"><span>Subtotal</span><span>R$ 249,90</span></div>
                <div className="flex justify-between"><span>Frete</span><span>R$ 29,90</span></div>
                <p className="text-[11px] text-blue-600 italic">Falta R$ 19,10 para frete grátis</p>
              </div>
              <div className="flex justify-between items-center py-4 border-t border-gray-100 font-bold tracking-widest">
                <span className="text-xl font-bold uppercase">Total</span>
                <span className="text-2xl font-bold text-[#2d1b0d]">R$ 279,80</span>
              </div>
              
              <button 
                onClick={handleCheckout} // Chama a função que redireciona
                className="w-full bg-[#2d1b0d] hover:bg-[#3d1a0a] text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] transition-all shadow-lg active:scale-[0.98]"
              >
                Finalizar Compra
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Ícones
const CartIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);
const SearchIcon = () => (
  <svg className="w-5 h-5 cursor-pointer hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);
const UserIcon = () => (
  <svg className="w-5 h-5 cursor-pointer hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
);