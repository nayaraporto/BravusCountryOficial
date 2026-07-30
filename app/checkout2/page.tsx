"use client";

import React from "react";
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";


export default function CheckoutPage() {
   const [isCartOpen, setIsCartOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#FDF8E1] font-sans flex flex-col">
      <Head>
        <title>Checkout | Bravus Country</title>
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

      {/* CONTEÚDO DE CHECKOUT */}
      <main className="flex-grow pt-32 pb-12 px-4 md:px-8 flex justify-center">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUNA ESQUERDA: DADOS PESSOAIS */}
          <div className="lg:col-span-7 bg-white rounded-[40px] border border-gray-200 shadow-sm p-6 md:p-10">
            <h2 className="text-center text-[#2d1b0d] text-2xl font-bold mb-8 uppercase tracking-widest">Dados Pessoais</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[14px] font-bold text-[#2d1b0d]">Nome Completo</label>
                  <input type="text" className="border-2 border-[#3182CE] rounded-lg p-3 outline-none transition focus:bg-blue-50/10" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[14px] font-bold text-[#2d1b0d]">CPF</label>
                  <input type="text" className="border-2 border-[#3182CE] rounded-lg p-3 outline-none transition focus:bg-blue-50/10" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[14px] font-bold text-[#2d1b0d]">E-mail</label>
                  <input type="email" className="border-2 border-[#3182CE] rounded-lg p-3 outline-none transition focus:bg-blue-50/10" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[14px] font-bold text-[#2d1b0d]">Telefone</label>
                  <input type="text" className="border-2 border-[#3182CE] rounded-lg p-3 outline-none transition focus:bg-blue-50/10" />
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-[16px] font-bold text-[#2d1b0d] mb-4 uppercase tracking-wider">Endereço de entrega</h3>
                <div className="flex flex-col gap-2 mb-4">
                  <label className="text-[14px] font-bold text-[#2d1b0d]">CEP</label>
                  <input type="text" className="border-2 border-[#3182CE] rounded-lg p-3 outline-none w-full md:w-1/2 transition focus:bg-blue-50/10" />
                </div>
                <div className="flex flex-col gap-2 mb-4">
                  <label className="text-[14px] font-bold text-[#2d1b0d]">Endereço</label>
                  <input type="text" className="border-2 border-[#3182CE] rounded-lg p-3 outline-none w-full transition focus:bg-blue-50/10" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[14px] font-bold text-[#2d1b0d]">Número</label>
                    <input type="text" className="border-2 border-[#3182CE] rounded-lg p-3 outline-none transition focus:bg-blue-50/10" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[14px] font-bold text-[#2d1b0d]">Complemento</label>
                    <input type="text" className="border-2 border-[#3182CE] rounded-lg p-3 outline-none transition focus:bg-blue-50/10" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[14px] font-bold text-[#2d1b0d]">Bairro</label>
                    <input type="text" className="border-2 border-[#3182CE] rounded-lg p-3 outline-none transition focus:bg-blue-50/10" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[14px] font-bold text-[#2d1b0d]">Cidade</label>
                    <input type="text" className="border-2 border-[#3182CE] rounded-lg p-3 outline-none transition focus:bg-blue-50/10" />
                  </div>
                </div>
              </div>

              <Link href="/pagamento" className="block w-full">
                <button type="button" className="w-full bg-[#3d2314] hover:bg-[#632f13] text-white font-bold py-4 rounded-2xl mt-6 transition uppercase tracking-widest text-sm shadow-md">
                  Continuar para Pagamento
                </button>
              </Link>
            </form>
          </div>

          {/* COLUNA DIREITA: RESUMO DO PEDIDO */}
          <div className="lg:col-span-5 flex flex-col gap-4 sticky top-28">
            <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 overflow-hidden h-fit">
              <div className="p-6 flex gap-4 items-center border-b border-gray-50 relative">
                <button className="absolute top-4 right-4 text-gray-400 hover:text-black font-bold text-xl">&times;</button>
                <img src="/chapeu-cinza.png" alt="Produto" className="w-20 h-20 object-cover rounded-2xl bg-gray-50" />
                <div className="flex-grow">
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Acessórios</span>
                  <h4 className="text-[#2d1b0d] font-bold text-sm leading-tight">Chapéu Pralana Arena</h4>
                  <div className="flex items-center gap-3 mt-2">
                    <button className="text-gray-400 font-bold hover:text-black transition">-</button>
                    <span className="text-sm font-bold">1</span>
                    <button className="text-gray-400 font-bold hover:text-black transition">+</button>
                  </div>
                </div>
                <div className="self-end">
                   <p className="text-[#a67c52] font-bold text-sm">R$ 320,00</p>
                </div>
              </div>

              <div className="p-8 space-y-4">
                <div className="flex justify-between text-sm text-gray-500 font-medium">
                  <span>Subtotal</span>
                  <span className="text-[#2d1b0d]">R$ 320,00</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500 font-medium">
                  <span>Frete</span>
                  <span className="text-[#2d1b0d]">R$ 19,90</span>
                </div>
                <p className="text-[11px] text-[#3182CE] font-medium italic">Falta R$ 19,10 para frete grátis</p>
                
                <div className="flex justify-between text-2xl font-bold text-[#2d1b0d] pt-6 border-t border-gray-100">
                  <span className="uppercase text-lg">Total</span>
                  <span>R$ 339,90</span>
                </div>

                <Link href="/pagamento">
                  <button className="w-full bg-[#2d1b0d] hover:bg-black text-white py-5 rounded-xl font-bold uppercase tracking-[0.2em] mt-6 transition shadow-lg">
                    Finalizar Compra
                  </button>
                </Link>
              </div>
            </div>
            
            <Link href="/produtos" className="text-center text-sm font-bold text-[#2d1b0d]/50 hover:text-[#2d1b0d] transition uppercase tracking-widest">
              ← Continuar Comprando
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}

// ÍCONES
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);
const UserIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
);
const CartIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17" /></svg>
);