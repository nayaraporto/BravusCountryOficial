import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function BravusLandingPage() {
  return (
    <div className="min-h-screen bg-black text-[#d4c3a1] font-sans selection:bg-[#450c08] selection:text-white">
      <Head>
        <title>Bravus Country | Estilo e Tradição</title>
      </Head>

      {/* Header / Navbar */}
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
            <CartIcon />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-end overflow-hidden">
        {/* Imagem de Fundo */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/fundo.png" 
            alt="Country Lifestyle Background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-black/80 via-black/30 to-transparent" />
        </div>

        {/* Conteúdo Textual */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 flex flex-col items-end text-right">
          <div className="max-w-xl flex flex-col items-end">
            
            {/* Título */}
            <h1 className="text-white text-4xl md:text-5xl lg:text-5xl font-serif font-bold leading-[1.1] uppercase tracking-[-0.02em]">
              Estilo de Vida <br />
              Tradição que <br />
              Nunca sai de moda <br />
            </h1>

            {/* Divisor com Estrela (Igual à imagem, mas branco) */}
            <div className="flex items-center gap-4 my-6 opacity-80">
              <div className="h-[1px] w-20 bg-white"></div>
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.784 1.4 8.168L12 18.896l-7.334 3.866 1.4-8.168L.132 9.21l8.2-1.192L12 .587z" />
              </svg>
              <div className="h-[1px] w-20 bg-white"></div>
            </div>

            {/* Descritivo Menor */}
            <div className="flex flex-col items-end gap-3 mb-8 text-right">
              <p className="text-white text-[10px] md:text-[12px] leading-relaxed max-w-[400px] font-light tracking-[0.05em] uppercase opacity-90">
                Descubra a moda country que combina tradição e estilo. 
                Roupas de qualidade para quem vive a vida do campo com autenticidade.
              </p>
            </div>

            <Link href="/produtos">
              <button className="bg-[#450c08] hover:bg-[#5c110e] text-white px-10 py-4 rounded-none font-black uppercase text-[9px] tracking-[0.25em] transition-all shadow-xl active:scale-95">
                Ver Produtos
              </button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-black py-10 border-t border-white/5 text-center">
        <p className="text-[8px] uppercase tracking-[0.4em] text-zinc-600">
          © 2026 Bravus Country Vintage
        </p>
      </footer>
    </div>
  );
}

// Ícones
const SearchIcon = () => (
  <svg className="w-4 h-4 cursor-pointer hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);
const UserIcon = () => (
  <svg className="w-4 h-4 cursor-pointer hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const CartIcon = () => (
  <svg className="w-4 h-4 cursor-pointer hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);