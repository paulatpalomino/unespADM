import React, { useState } from "react";

const tradeoffs = [
  {
    id: "compartilhamento",
    action: "Compartilho mais dados entre órgãos",
    gain: "Melhor coordenação intersetorial de políticas",
    risk: "Violação de finalidade (function creep)",
    gainIcon: "🤝",
    riskIcon: "⚠️",
    detail: "Function creep: dados coletados para um fim passam a ser usados para outros sem autorização. Exemplo: dados do CadÚnico usados para finalidades não previstas na coleta original.",
  },
  {
    id: "preditiva",
    action: "Uso análise preditiva e machine learning",
    gain: "Focalização mais precisa de políticas",
    risk: "Classificações discriminatórias opacas",
    gainIcon: "🎯",
    riskIcon: "🚫",
    detail: "Modelos preditivos podem reproduzir vieses presentes nos dados históricos, estigmatizando territórios vulneráveis ou populações específicas sem possibilidade de contestação.",
  },
  {
    id: "transparencia",
    action: "Amplio transparência e dados abertos",
    gain: "Accountability e controle social",
    risk: "Exposição indevida de dados pessoais",
    gainIcon: "📂",
    riskIcon: "🔓",
    detail: "A LAI exige publicidade; a LGPD exige proteção. A tensão entre esses dois marcos é constitutiva e deve ser gerida caso a caso, não eliminada.",
  },
  {
    id: "centralizacao",
    action: "Centralizo dashboards e painéis analíticos",
    gain: "Visão integrada para tomada de decisão",
    risk: "Vigilância e concentração de poder",
    gainIcon: "📊",
    riskIcon: "👁️",
    detail: "Painéis centralizados concentram capacidade analítica — e portanto poder — em quem controla o dashboard. Sem governança, isso pode criar assimetrias de informação entre níveis de gestão.",
  },
];

export default function TradeoffsTable() {
  const [active, setActive] = useState(null);
  const activeData = tradeoffs.find((t) => t.id === active);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-6">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-5">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Integração gera valor, mas também gera risco
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Slide 11 — Trade-offs na implementação de ecossistemas de dados públicos
          </p>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden mb-5">
          {/* Header */}
          <div className="grid grid-cols-12 bg-slate-800">
            <div className="col-span-4 p-3.5 text-xs font-bold uppercase tracking-wide text-white">
              Se integro mais...
            </div>
            <div className="col-span-4 p-3.5 text-xs font-bold uppercase tracking-wide text-emerald-300">
              ✓ Ganho potencial
            </div>
            <div className="col-span-4 p-3.5 text-xs font-bold uppercase tracking-wide text-red-300">
              ✕ Risco proporcional
            </div>
          </div>

          {/* Rows */}
          {tradeoffs.map((t, i) => (
            <div
              key={t.id}
              onClick={() => setActive(active === t.id ? null : t.id)}
              className={`grid grid-cols-12 cursor-pointer transition-all duration-200 border-b border-slate-100 ${
                active === t.id ? "ring-2 ring-inset ring-blue-300" : ""
              } hover:bg-slate-50`}
            >
              <div className="col-span-4 p-3.5 bg-slate-50/80">
                <p className="text-sm font-semibold text-slate-800">{t.action}</p>
              </div>
              <div className="col-span-4 p-3.5 bg-emerald-50/40">
                <div className="flex items-start gap-2">
                  <span className="text-base flex-shrink-0">{t.gainIcon}</span>
                  <p className="text-sm text-emerald-800">{t.gain}</p>
                </div>
              </div>
              <div className="col-span-4 p-3.5 bg-red-50/40">
                <div className="flex items-start gap-2">
                  <span className="text-base flex-shrink-0">{t.riskIcon}</span>
                  <p className="text-sm text-red-800">{t.risk}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-5">
          {/* Detail panel */}
          <div className="flex-1">
            {activeData ? (
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-5">
                <h3 className="text-base font-bold text-slate-800 mb-2">{activeData.action}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{activeData.detail}</p>
                <div className="mt-3 flex gap-3">
                  <div className="flex-1 bg-emerald-50 rounded-lg p-2.5 text-center">
                    <span className="text-lg">{activeData.gainIcon}</span>
                    <p className="text-xs text-emerald-700 mt-1 font-medium">{activeData.gain}</p>
                  </div>
                  <div className="flex items-center text-slate-300 font-bold text-lg">⇄</div>
                  <div className="flex-1 bg-red-50 rounded-lg p-2.5 text-center">
                    <span className="text-lg">{activeData.riskIcon}</span>
                    <p className="text-xs text-red-700 mt-1 font-medium">{activeData.risk}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/60 rounded-2xl border-2 border-dashed border-slate-300 p-6 text-center">
                <p className="text-sm text-slate-400">Clique em uma linha para ver a análise detalhada do trade-off</p>
              </div>
            )}
          </div>

          {/* Applied case */}
          <div className="lg:w-80">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide mb-2">📌 Caso aplicado</p>
              <p className="text-sm text-blue-800 leading-relaxed">
                Plataformas educacionais que articulam dados de matrícula, frequência, avaliação e território socioeconômico: valor público real, mas exigem governança para evitar leituras simplistas e estigmatização de escolas vulneráveis.
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-4 mb-4">
              <p className="text-xs text-slate-300 italic leading-relaxed">
                "As sociedades modernas tendem a resolver problemas técnicos gerando novos problemas em dimensões que não estavam no radar."
              </p>
              <p className="text-xs text-slate-400 mt-2">— Vanderburg (2011)</p>
            </div>

            <div className="bg-amber-50 border border-amber-300 rounded-xl p-3">
              <p className="text-xs font-semibold text-amber-700 mb-1">⚖️ Princípio central</p>
              <p className="text-xs text-amber-800">
                A responsabilidade deve ser proporcional ao poder analítico que se cria.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-5 text-xs text-slate-400 text-center">
          Prova Didática — Ponto 9 · Ecossistemas de Dados no Setor Público
        </p>
      </div>
    </div>
  );
}
