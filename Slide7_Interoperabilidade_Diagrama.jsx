import React, { useState } from "react";

const layers = [
  {
    id: "normativa",
    label: "Normativa",
    subtitle: "Conformidade legal e finalística",
    examples: ["Decreto 10.046/2019", "Compartilhamento amplo, restrito, específico", "Finalidade legítima"],
    radius: 280,
    fill: "#1B3A6B",
    textColor: "#FFFFFF",
    description: "Assegura que o fluxo de dados respeita regras legais, institucionais e finalísticas"
  },
  {
    id: "organizacional",
    label: "Organizacional",
    subtitle: "Processos e responsabilidades",
    examples: ["Fluxos alinhados entre órgãos", "Papéis definidos (LGPD)", "Rotinas compatíveis"],
    radius: 215,
    fill: "#2E5A8E",
    textColor: "#FFFFFF",
    description: "Alinha fluxos, processos e responsabilidades entre instituições"
  },
  {
    id: "semantica",
    label: "Semântica",
    subtitle: "Significado compartilhado",
    examples: ["Ontologias e vocabulários", "Categorias compatíveis", "Metadados padronizados"],
    radius: 150,
    fill: "#4A90C4",
    textColor: "#FFFFFF",
    description: "Garante que os sistemas compartilham o mesmo significado dos dados"
  },
  {
    id: "tecnica",
    label: "Técnica",
    subtitle: "Conexão operacional",
    examples: ["APIs REST, JSON, XML", "Protocolos de rede", "Formatos de dados"],
    radius: 85,
    fill: "#7CB8E4",
    textColor: "#1A1A1A",
    description: "Permite que sistemas troquem dados por meio de formatos e protocolos"
  },
];

export default function InteroperabilityDiagram() {
  const [activeLayer, setActiveLayer] = useState(null);
  const cx = 350;
  const cy = 310;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-start p-6">
      <div className="w-full max-w-5xl">
        {/* Title */}
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Interoperabilidade: Mais do que Conexão Técnica
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Slide 7 — Quatro dimensões da interoperabilidade em ecossistemas de dados públicos
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-6">
          {/* SVG Diagram */}
          <div className="flex-shrink-0">
            <svg width="700" height="620" viewBox="0 0 700 620">
              {/* Concentric circles */}
              {layers.map((layer, i) => (
                <g key={layer.id}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={layer.radius}
                    fill={layer.fill}
                    stroke={activeLayer === layer.id ? "#FFD700" : "rgba(255,255,255,0.15)"}
                    strokeWidth={activeLayer === layer.id ? 3 : 1}
                    style={{ cursor: "pointer", transition: "all 0.2s ease" }}
                    onMouseEnter={() => setActiveLayer(layer.id)}
                    onMouseLeave={() => setActiveLayer(null)}
                    onClick={() => setActiveLayer(activeLayer === layer.id ? null : layer.id)}
                  />
                </g>
              ))}

              {/* Labels on circles */}
              {/* Normativa - top area */}
              <text x={cx} y={cy - 252} textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="system-ui">
                NORMATIVA
              </text>
              <text x={cx} y={cy - 235} textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="11" fontFamily="system-ui">
                Conformidade legal e finalística
              </text>

              {/* Organizacional */}
              <text x={cx} y={cy - 183} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="system-ui">
                ORGANIZACIONAL
              </text>
              <text x={cx} y={cy - 167} textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="10" fontFamily="system-ui">
                Processos e responsabilidades
              </text>

              {/* Semântica */}
              <text x={cx} y={cy - 115} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="system-ui">
                SEMÂNTICA
              </text>
              <text x={cx} y={cy - 100} textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="10" fontFamily="system-ui">
                Significado compartilhado
              </text>

              {/* Técnica - center */}
              <text x={cx} y={cy - 8} textAnchor="middle" fill="#1A1A1A" fontSize="13" fontWeight="700" fontFamily="system-ui">
                TÉCNICA
              </text>
              <text x={cx} y={cy + 8} textAnchor="middle" fill="rgba(0,0,0,0.6)" fontSize="10" fontFamily="system-ui">
                Conexão
              </text>
              <text x={cx} y={cy + 20} textAnchor="middle" fill="rgba(0,0,0,0.6)" fontSize="10" fontFamily="system-ui">
                operacional
              </text>

              {/* Right-side annotation lines */}
              {/* Técnica */}
              <line x1={cx + 62} y1={cy} x2={cx + 310} y2={cy - 140} stroke="#7CB8E4" strokeWidth="1.5" strokeDasharray="4,3" />
              <circle cx={cx + 310} cy={cy - 140} r="3" fill="#7CB8E4" />
              <text x={cx + 318} y={cy - 148} fill="#4A6A8A" fontSize="10" fontFamily="system-ui" fontWeight="600">APIs REST, JSON, XML</text>
              <text x={cx + 318} y={cy - 135} fill="#6A8AAA" fontSize="9.5" fontFamily="system-ui">Protocolos · Formatos</text>

              {/* Semântica */}
              <line x1={cx + 108} y1={cy - 105} x2={cx + 310} y2={cy - 80} stroke="#4A90C4" strokeWidth="1.5" strokeDasharray="4,3" />
              <circle cx={cx + 310} cy={cy - 80} r="3" fill="#4A90C4" />
              <text x={cx + 318} y={cy - 88} fill="#4A6A8A" fontSize="10" fontFamily="system-ui" fontWeight="600">Ontologias e vocabulários</text>
              <text x={cx + 318} y={cy - 75} fill="#6A8AAA" fontSize="9.5" fontFamily="system-ui">Categorias · Metadados</text>

              {/* Organizacional */}
              <line x1={cx + 155} y1={cy - 150} x2={cx + 310} y2={cy - 20} stroke="#2E5A8E" strokeWidth="1.5" strokeDasharray="4,3" />
              <circle cx={cx + 310} cy={cy - 20} r="3" fill="#2E5A8E" />
              <text x={cx + 318} y={cy - 28} fill="#4A6A8A" fontSize="10" fontFamily="system-ui" fontWeight="600">Fluxos entre órgãos</text>
              <text x={cx + 318} y={cy - 15} fill="#6A8AAA" fontSize="9.5" fontFamily="system-ui">Papéis · Rotinas · LGPD</text>

              {/* Normativa */}
              <line x1={cx + 200} y1={cy - 200} x2={cx + 310} y2={cy + 40} stroke="#1B3A6B" strokeWidth="1.5" strokeDasharray="4,3" />
              <circle cx={cx + 310} cy={cy + 40} r="3" fill="#1B3A6B" />
              <text x={cx + 318} y={cy + 32} fill="#4A6A8A" fontSize="10" fontFamily="system-ui" fontWeight="600">Decreto 10.046/2019</text>
              <text x={cx + 318} y={cy + 45} fill="#6A8AAA" fontSize="9.5" fontFamily="system-ui">Amplo · Restrito · Específico</text>

              {/* Bottom insight box */}
              <rect x={50} y={520} width={600} height={70} rx="8" fill="#FFF8E1" stroke="#E8C547" strokeWidth="1.5" />
              <text x={350} y={545} textAnchor="middle" fill="#8B6914" fontSize="12" fontWeight="700" fontFamily="system-ui">
                ⚠ Insight central da aula
              </text>
              <text x={350} y={565} textAnchor="middle" fill="#6B5A20" fontSize="11.5" fontFamily="system-ui">
                Há integrações que funcionam tecnicamente, mas falham institucionalmente.
              </text>
              <text x={350} y={580} textAnchor="middle" fill="#6B5A20" fontSize="11.5" fontFamily="system-ui">
                O dado circula, mas não coordena. O sistema conecta, mas os significados não se alinham.
              </text>
            </svg>
          </div>

          {/* Side panel - detail on hover/click */}
          <div className="flex-1 min-w-0 lg:pt-8">
            {activeLayer ? (
              <div className="bg-white rounded-xl shadow-md border border-slate-200 p-5 transition-all duration-200">
                {(() => {
                  const layer = layers.find(l => l.id === activeLayer);
                  return (
                    <>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: layer.fill }} />
                        <h3 className="text-lg font-bold text-slate-800">{layer.label}</h3>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">{layer.description}</p>
                      <div className="space-y-1.5">
                        {layer.examples.map((ex, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="text-xs mt-0.5" style={{ color: layer.fill }}>●</span>
                            <span className="text-sm text-slate-700">{ex}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="bg-white/60 rounded-xl border border-dashed border-slate-300 p-5 text-center">
                <p className="text-sm text-slate-400">
                  Clique ou passe o mouse sobre uma camada para ver detalhes
                </p>
              </div>
            )}

            {/* Legend */}
            <div className="mt-5 bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Camadas (de dentro para fora)</p>
              <div className="space-y-2.5">
                {[...layers].reverse().map(layer => (
                  <div
                    key={layer.id}
                    className="flex items-center gap-3 cursor-pointer rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-50"
                    onMouseEnter={() => setActiveLayer(layer.id)}
                    onMouseLeave={() => setActiveLayer(null)}
                  >
                    <div className="w-3.5 h-3.5 rounded-full flex-shrink-0" style={{ backgroundColor: layer.fill }} />
                    <div>
                      <span className="text-sm font-semibold text-slate-700">{layer.label}</span>
                      <span className="text-xs text-slate-400 ml-2">{layer.subtitle}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Source note */}
            <p className="mt-3 text-xs text-slate-400 text-center">
              Prova Didática — Ponto 9 · Ecossistemas de Dados no Setor Público
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
