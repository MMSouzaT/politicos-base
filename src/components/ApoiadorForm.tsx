"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/data/site";

export function ApoiadorForm() {
  const [nome, setNome] = useState("");
  const [bairro, setBairro] = useState("");
  const [interesse, setInteresse] = useState("Quero ser voluntário");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const mensagem = `Olá! Me chamo ${nome}, moro no bairro ${bairro} e quero apoiar o mandato: "${interesse}".`;
    const numero = site.whatsappPrincipal.replace(/\D/g, "");
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-4 rounded-2xl border border-navy-950/8 bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-800">
          Nome completo
          <input
            required
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Como podemos te chamar?"
            className="rounded-lg border border-navy-950/15 px-4 py-2.5 text-sm text-navy-950 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-800">
          Bairro
          <input
            required
            type="text"
            value={bairro}
            onChange={(e) => setBairro(e.target.value)}
            placeholder="Onde você mora em Lauro de Freitas"
            className="rounded-lg border border-navy-950/15 px-4 py-2.5 text-sm text-navy-950 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-800">
        Como você quer ajudar?
        <select
          value={interesse}
          onChange={(e) => setInteresse(e.target.value)}
          className="rounded-lg border border-navy-950/15 bg-white px-4 py-2.5 text-sm text-navy-950 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30"
        >
          <option>Quero ser voluntário</option>
          <option>Quero me filiar ao partido</option>
          <option>Quero divulgar o mandato na minha rua/bairro</option>
          <option>Quero apenas entrar no grupo de WhatsApp</option>
        </select>
      </label>

      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-semibold text-navy-950 shadow-card transition-colors hover:bg-gold-400"
      >
        Enviar pelo WhatsApp
        <Send className="h-4 w-4" />
      </button>
      <p className="text-xs text-navy-700/60">
        Ao enviar, abriremos o WhatsApp com sua mensagem já preenchida para o gabinete do mandato.
      </p>
    </form>
  );
}
