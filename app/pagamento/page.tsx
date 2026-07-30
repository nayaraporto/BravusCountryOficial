"use client";

import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";

export default function PaymentPage() {
  const [method, setMethod] = useState("cartao");

  return (
    <div className="min-h-screen bg-[#FDF8E1] font-sans flex flex-col">
      <Head>
        <title>Pagamento | Bravus Country</title>
      </Head>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-[#2d1b0d] px-8 py-3 flex items-center justify-between shadow-lg">
        <div className="flex-1 hidden md:flex gap-10 text-[14px] font-bold tracking-[0.25em] uppercase text-[#D4C3A1]">
          <Link href="/login" className="hover:opacity-70 transition-opacity">Entrar</Link>
          <Link href="/produtos" className="hover:opacity-70 transition-opacity">Produtos</Link>
          <Link href="/destaques" className="hover:opacity-70 transition-opacity">Destaque</Link>
        </div>

        <div className="flex justify-center">
          <img 
            src="/logo.png" 
            alt="Bravus Country" 
            className="h-12 md:h-14 object-contain" 
          />
        </div>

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

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-grow pt-32 pb-12 px-4 flex justify-center items-center">
        <div className="max-w-4xl w-full bg-white rounded-[40px] border border-gray-200 shadow-sm p-6 md:p-12">
          <h2 className="text-center text-[#2d1b0d] text-xl font-bold mb-8 uppercase tracking-widest">Pagamento</h2>

          {/* SELEÇÃO DE MÉTODO */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <button 
              onClick={() => setMethod("cartao")}
              className={`p-4 rounded-xl border-2 transition flex flex-col items-center justify-center ${method === 'cartao' ? 'border-[#3182CE]' : 'border-gray-200'}`}
            >
              <span className="font-bold text-[#2d1b0d] uppercase text-sm">Cartão</span>
              <span className="text-[11px] text-gray-500">Até 12x sem juros</span>
            </button>
            <button 
              onClick={() => setMethod("pix")}
              className={`p-4 rounded-xl border-2 transition flex flex-col items-center justify-center ${method === 'pix' ? 'border-[#3182CE]' : 'border-gray-200'}`}
            >
              <span className="font-bold text-[#2d1b0d] uppercase text-sm">Pix</span>
              <span className="text-[11px] text-gray-500">Aprovação imediata</span>
            </button>
            <button 
              onClick={() => setMethod("boleto")}
              className={`p-4 rounded-xl border-2 transition flex flex-col items-center justify-center ${method === 'boleto' ? 'border-[#3182CE]' : 'border-gray-200'}`}
            >
              <span className="font-bold text-[#2d1b0d] uppercase text-sm">Boleto</span>
              <span className="text-[11px] text-gray-500">Vence em 3 dias</span>
            </button>
          </div>

          {/* FORMULÁRIO DE CARTÃO (Visível apenas se 'cartao' selecionado) */}
          {method === "cartao" && (
            <form className="space-y-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-bold text-[#2d1b0d]">Número do cartão</label>
                <input 
                  type="text" 
                  placeholder="0000 0000 0000 0000" 
                  className="w-full border-2 border-[#3182CE] rounded-lg p-3 text-sm outline-none placeholder:text-gray-300" 
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-bold text-[#2d1b0d]">Nome no cartão</label>
                <input 
                  type="text" 
                  placeholder="Como está no cartão" 
                  className="w-full border-2 border-[#3182CE] rounded-lg p-3 text-sm outline-none placeholder:text-gray-300" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-bold text-[#2d1b0d]">Validade</label>
                  <input 
                    type="text" 
                    placeholder="MM/AA" 
                    className="w-full border-2 border-[#3182CE] rounded-lg p-3 text-sm outline-none placeholder:text-gray-300" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-bold text-[#2d1b0d]">CVV</label>
                  <input 
                    type="text" 
                    placeholder="000" 
                    className="w-full border-2 border-[#3182CE] rounded-lg p-3 text-sm outline-none placeholder:text-gray-300" 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-bold text-[#2d1b0d]">Parcelas</label>
                <select className="w-full border-2 border-[#3182CE] rounded-lg p-3 text-sm outline-none bg-white appearance-none cursor-pointer">
                  <option>1x de R$ 899,90 sem juros</option>
                  <option>2x de R$ 449,95 sem juros</option>
                  <option>3x de R$ 299,96 sem juros</option>
                </select>
              </div>
            </form>
          )}

           {method === "pix" && (
  <div className="flex flex-col items-center py-4 animate-fadeIn">
    {/* QR Code Container */}
    <div className="bg-gray-100 p-6 rounded-2xl mb-6">
      <img 
        src="/qr-code.png" // Substitua pelo seu gerador de QR Code
        alt="QR Code Pix" 
        className="w-48 h-48 object-contain"
      />
    </div>

    {/* Instruções */}
    <div className="text-center mb-6">
      <h3 className="font-bold text-[#2d1b0d] text-lg">Escaneie o QR Code para pagar</h3>
      <p className="text-gray-500 text-sm mt-1">Ou copie o código PIX</p>
    </div>

    {/* Copia e Cola Input */}
    <div className="w-full max-w-md relative mb-8">
      <input 
        type="text" 
        readOnly 
        value="00020126580014BR.GOV.BCB.PIX..." 
        className="w-full border-2 border-gray-200 rounded-xl p-4 pr-12 text-xs text-gray-500 bg-gray-50 outline-none"
      />
      <button 
        type="button"
        onClick={() => navigator.clipboard.writeText("00020126580014BR.GOV.BCB.PIX...")}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#3182CE] transition"
      >
        <CopyIcon />
      </button>
    </div>
  </div>
)}


          {/* BOTÕES DE AÇÃO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
            <Link href="/checkout">
              <button className="w-full border-2 border-[#3182CE] text-[#2d1b0d] font-bold py-4 rounded-xl uppercase tracking-widest text-sm transition hover:bg-gray-50">
                Voltar
              </button>
            </Link>
            <button className="w-full bg-[#3d2314] hover:bg-[#632f13] text-white font-bold py-4 rounded-xl uppercase tracking-widest text-sm shadow-md transition">
              Finalizar Pedido
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

// Ícones (Mesmos do código anterior)
const SearchIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const UserIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const CartIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17" /></svg>;
const CopyIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);