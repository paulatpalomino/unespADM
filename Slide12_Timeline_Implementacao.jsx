import React, { useState } from "react";

const steps = [
  {
    id: "mapear",
    num: 1,
    verb: "Mapear",
    label: "Bases, fluxos e lacunas",
    color: "#1B3A6B",
    icon: "🗺️",
    description: "Antes de integrar, compreender o que existe, onde está, como circula e quais lacunas ou redundâncias estão presentes.",
    details: [
      "Inventariar todas as bases de dados existentes",
      "Documentar formatos, periodicidade e responsáveis",
      "Identificar redundâncias e inconsistências",
      "Mapear fluxos de dados entre órgãos",
    ],
    slideRef: "Slides 3–4",
  },
  {
    id: "definir",
    num: 2,
    verb: "Definir",
    label: "Finalidade e valor público",
    color: "#2E5A8E",
    icon: "🎯",
    description: "A integração não deve ser feita porque é tecnicamente possível, mas porque há um propósito legítimo. Lógica oposta à autonomização técnica (Ellul).",
    details: [
      "Qual problema público se quer resolver?",
      "Qual o valor público esperado?",
      "A finalidade é clara, legítima e justificável?",
      "A integração é proporcional ao objetivo?",
    ],
    slideRef: "Tese central (Ellul, 2004)",
  },
  {
    id: "padronizar",
    num: 3,
    verb: "Padronizar",
    label: "Integrar e documentar",
    color: "#3D7AB5",
    icon: "⚙️",
    description: "Metadados, APIs, processos ETL, vocabulários controlados — tudo com documentação. A base técnica que viabiliza a interoperabilidade.",
    details: [
      "Definir padrões de metadados",
      "Implementar APIs e processos ETL",
      "Criar catálogo de dados documentado",
      "Garantir interoperabilidade semântica",
    ],
    slideRef: "Slides 7–8",
  },
  {
    id: "instituir",
    num: 4,
    verb: "Instituir",
    label: "Governança",
    color: "#4A90C4",
    icon: "🏛️",
    description: "Papéis, regras, accountability, em conformidade com a LGPD e o marco regulatório. Governança não é adição posterior — é condição constitutiva.",
    details: [
      "Definir controlador, operador e encarregado (LGPD)",
      "Estabelecer políticas de acesso e compartilhamento",
      "Criar comitê de governança de dados",
      "Formalizar em normativas e acordos",
    ],
    slideRef: "Slide 9",
  },
  {
    id: "monitorar",
    num: 5,
    verb: "Monitorar",
    label: "Riscos e direitos",
    color: "#059669",
    icon: "🔍",
    description: "Um ecossistema não termina quando entra em operação. Monitoramento contínuo de segurança, qualidade, impacto institucional e respeito a direitos fundamentais.",
    details: [
      "Auditar uso e acesso periodicamente",
      "Avaliar impacto sobre direitos (RIPD)",
      "Monitorar qualidade dos dados",
      "Revisar governança conforme contexto muda",
    ],
    slideRef: "Slide 10",
  },
];

export default function ImplementationTimeline() {
  const [active, setActive] = useState(null);
  const activeData = steps.find((s) => s.id === active);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-6">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Cinco movimentos para implementação responsável
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Slide 12 — Síntese operacional que retoma a estrutura da aula
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Horizontal connector line */}
          <div className="absolute top-[52px] left-[10%] right-[10%] h-1 bg-gradient-to-r from-slate-800 via-blue-500 to-emerald-500 rounded-full hidden lg:block" />

          <div className="flex flex-col lg:flex-row items-start lg:items-start gap-4 lg:gap-2">
            {steps.map((step, i) => (
              <div key={step.id} className="flex-1 flex flex-col items-center">
                {/* Circle */}
                <div
                  onClick={() => setActive(active === step.id ? null : step.id)}
                  className={`w-[104px] h-[104px] rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-300 relative z-10 ${
                    active === step.id ? "scale-110 shadow-xl" : "shadow-md hover:scale-105 hover:shadow-lg"
                  }`}
                  style={{
                    backgroundColor: active === step.id ? step.color : "#FFFFFF",
                    border: `3px solid ${step.color}`,
                  }}
                >
                  <span className="text-2xl">{step.icon}</span>
                  <span
                    className="text-xs font-bold mt-1"
                    style={{ color: active === step.id ? "#FFFFFF" : step.color }}
                  >
                    {step.num}. {step.verb}
                  </span>
                </div>

                {/* Label below */}
                <p className="text-xs text-slate-600 text-center mt-2 font-medium leading-tight max-w-[120px]">
                  {step.label}
                </p>

                {/* Arrow (mobile) */}
                {i < steps.length - 1 && (
                  <div className="lg:hidden my-1">
                    <svg width="16" height="20" viewBox="0 0 16 20">
                      <path d="M8 2 L8 14 M4 10 L8 16 L12 10" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        <div className="mt-8">
          {activeData ? (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 transition-all duration-200">
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                  style={{ backgroundColor: activeData.color + "15" }}
                >
                  {activeData.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: activeData.color }}
                    >
                      Passo {activeData.num}
                    </span>
                    <span className="text-xs text-slate-400">{activeData.slideRef}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mt-0.5">
                    {activeData.verb}: {activeData.label}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-4 leading-relaxed">{activeData.description}</p>

              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Na prática</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeData.details.map((d, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <div
                        className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                        style={{ backgroundColor: activeData.color }}
                      />
                      <p className="text-sm text-slate-700">{d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/60 rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center">
              <p className="text-sm text-slate-400">Clique em um passo para ver detalhes e conexão com os slides da aula</p>
            </div>
          )}
        </div>

        {/* Bottom insight */}
        <div className="mt-6 bg-slate-800 rounded-xl p-4 text-center">
          <p className="text-sm text-slate-200 italic">
            "Responsiveness by design: governança desde a concepção, não como adição posterior."
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Mesmo espírito do princípio de privacy by design da LGPD
          </p>
        </div>

        <p className="mt-5 text-xs text-slate-400 text-center">
          Prova Didática — Ponto 9 · Ecossistemas de Dados no Setor Público
        </p>
      </div>
    </div>
  );
}
