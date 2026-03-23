import React, { useState } from "react";

const stages = [
  {
    id: "sources",
    label: "Fontes",
    icon: "🗄️",
    color: "#1B3A6B",
    items: ["CadÚnico", "Censo Escolar", "CNIS", "SUS", "CRAS"],
    description: "Bases de dados originais, cada uma com seu formato, periodicidade e responsável. Dados brutos, heterogêneos e frequentemente inconsistentes entre si.",
  },
  {
    id: "extract",
    label: "Extração",
    icon: "📥",
    color: "#2E5A8E",
    items: ["APIs REST", "Consultas SQL", "Web scraping", "Exportação CSV/XML", "Conecta Gov"],
    description: "Coleta dos dados das fontes originais via APIs, consultas diretas a bancos ou exportações. O Conecta Gov do governo federal opera por essa lógica.",
  },
  {
    id: "transform",
    label: "Transformação",
    icon: "⚙️",
    color: "#3D7AB5",
    items: ["Padronização de CPFs", "Resolução de homonímias", "Compatibilização de categorias", "Validação e limpeza", "Enriquecimento com metadados"],
    description: "Etapa mais complexa e subestimada. Padronizar identificadores, resolver duplicidades, compatibilizar categorias entre bases diferentes. Em Python: Pandas, Apache Airflow.",
  },
  {
    id: "load",
    label: "Carga",
    icon: "📤",
    color: "#4A90C4",
    items: ["Data warehouse", "Data lake", "Modelo dimensional", "Modelo relacional", "Índices e partições"],
    description: "Dados transformados são carregados em estrutura otimizada para consulta. Pode ser modelo relacional (Date, 2004), dimensional (star schema) ou data lake.",
  },
  {
    id: "analysis",
    label: "Análise",
    icon: "📊",
    color: "#059669",
    items: ["Dashboards", "Indicadores", "Relatórios", "Modelos preditivos", "Apoio à decisão"],
    description: "Dados integrados alimentam painéis, indicadores sociais (Jannuzzi, 2016), modelos analíticos e ferramentas de apoio à decisão para gestores públicos.",
  },
];

const qualityDimensions = [
  { label: "Completude", desc: "Todos os campos preenchidos?", icon: "📋" },
  { label: "Consistência", desc: "Sem contradições internas?", icon: "🔄" },
  { label: "Temporalidade", desc: "Dados atualizados?", icon: "⏱️" },
  { label: "Acurácia", desc: "Dados corretos?", icon: "🎯" },
];

export default function ETLPipeline() {
  const [activeStage, setActiveStage] = useState(null);
  const activeData = stages.find((s) => s.id === activeStage);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-6">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-5">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Sem base técnica, o ecossistema não escala
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Slide 7 — Pipeline ETL e componentes da infraestrutura de dados públicos
          </p>
        </div>

        {/* Pipeline flow */}
        <div className="flex items-stretch gap-0 mb-6 overflow-x-auto pb-2">
          {stages.map((stage, i) => (
            <React.Fragment key={stage.id}>
              <div
                onClick={() => setActiveStage(activeStage === stage.id ? null : stage.id)}
                className={`flex-1 min-w-[150px] cursor-pointer rounded-xl border-2 transition-all duration-200 p-4 ${
                  activeStage === stage.id
                    ? "shadow-lg scale-[1.03] border-opacity-100"
                    : "shadow-sm hover:shadow-md border-opacity-40"
                }`}
                style={{
                  borderColor: activeStage === stage.id ? stage.color : stage.color + "66",
                  backgroundColor: activeStage === stage.id ? stage.color + "10" : "#FFFFFF",
                }}
              >
                <div className="text-center">
                  <span className="text-2xl">{stage.icon}</span>
                  <h3 className="text-sm font-bold mt-2" style={{ color: stage.color }}>
                    {stage.label}
                  </h3>
                  <div className="mt-2 space-y-1">
                    {stage.items.map((item, j) => (
                      <p key={j} className="text-xs text-slate-500 leading-tight">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              {i < stages.length - 1 && (
                <div className="flex items-center px-1 flex-shrink-0">
                  <svg width="32" height="24" viewBox="0 0 32 24">
                    <path
                      d="M4 12 L22 12 M18 6 L24 12 L18 18"
                      fill="none"
                      stroke={i < 3 ? "#94A3B8" : "#10B981"}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-5">
          {/* Detail panel */}
          <div className="flex-1">
            {activeData ? (
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-5 transition-all duration-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{activeData.icon}</span>
                  <h3 className="text-lg font-bold text-slate-800">{activeData.label}</h3>
                </div>
                <p className="text-sm text-slate-600 mb-4">{activeData.description}</p>
                <div className="bg-slate-50 rounded-lg p-3">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                    Componentes
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeData.items.map((item, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: activeData.color + "15",
                          color: activeData.color,
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/60 rounded-2xl border-2 border-dashed border-slate-300 p-6 text-center">
                <p className="text-sm text-slate-400">
                  Clique em uma etapa do pipeline para ver detalhes
                </p>
              </div>
            )}
          </div>

          {/* Quality dimensions */}
          <div className="lg:w-72">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
                Qualidade dos dados — 4 dimensões
              </p>
              <div className="space-y-3">
                {qualityDimensions.map((dim, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <span className="text-lg flex-shrink-0">{dim.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">{dim.label}</p>
                      <p className="text-xs text-slate-500">{dim.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rastreabilidade */}
            <div className="mt-4 bg-amber-50 border border-amber-300 rounded-xl p-3">
              <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-1">
                📍 Data lineage
              </p>
              <p className="text-xs text-amber-800">
                Rastreabilidade: saber de onde veio cada dado, por quais transformações passou e quem o acessou. Essencial para auditoria e accountability.
              </p>
            </div>

            {/* Key insight */}
            <div className="mt-4 bg-slate-800 rounded-xl p-3">
              <p className="text-xs text-slate-300 italic">
                "Trocar dados entre sistemas não é o mesmo que produzir informação confiável. Sem base técnica, a integração reproduz inconsistências em escala."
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
