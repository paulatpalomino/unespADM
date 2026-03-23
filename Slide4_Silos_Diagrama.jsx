import React, { useState } from "react";

const databases = [
  {
    id: "cadúnico",
    label: "CadÚnico",
    subtitle: "Cadastro Único para Programas Sociais",
    stat: "93 mi de pessoas",
    icon: "📋",
    color: "#1B3A6B",
    x: 130,
    y: 160,
    details: "Renda, composição familiar, moradia, escolaridade, situação de trabalho. Gerido pelo MDS.",
  },
  {
    id: "censo",
    label: "Censo Escolar",
    subtitle: "Dados Educacionais — INEP",
    stat: "47 mi de matrículas",
    icon: "🎓",
    color: "#2E5A8E",
    x: 430,
    y: 80,
    details: "Matrículas, docentes, infraestrutura escolar, modalidades de ensino. Coleta anual pelo INEP.",
  },
  {
    id: "cnis",
    label: "CNIS",
    subtitle: "Cadastro Nacional de Informações Sociais",
    stat: "Registros previdenciários",
    icon: "💼",
    color: "#3D7AB5",
    x: 730,
    y: 160,
    details: "Vínculos empregatícios, remunerações, contribuições previdenciárias. Gerido pelo INSS.",
  },
  {
    id: "sus",
    label: "SUS",
    subtitle: "Sistema Único de Saúde",
    stat: "Múltiplos sistemas",
    icon: "🏥",
    color: "#4A90C4",
    x: 230,
    y: 370,
    details: "SIM, SINASC, SIH, SIA, SI-PNI e dezenas de outros subsistemas. Gerido pelo MS/DATASUS.",
  },
  {
    id: "cras",
    label: "CRAS",
    subtitle: "Centro de Referência de Assistência Social",
    stat: "Atendimentos sociais",
    icon: "🏘️",
    color: "#6BAED6",
    x: 580,
    y: 370,
    details: "Registros de atendimento, acompanhamento familiar, encaminhamentos. Gerido pelo MDS/SUAS.",
  },
];

const brokenConnections = [
  { from: "cadúnico", to: "censo", dashColor: "#CBD5E1" },
  { from: "censo", to: "cnis", dashColor: "#CBD5E1" },
  { from: "cadúnico", to: "sus", dashColor: "#CBD5E1" },
  { from: "cnis", to: "cras", dashColor: "#CBD5E1" },
  { from: "sus", to: "cras", dashColor: "#CBD5E1" },
  { from: "censo", to: "cras", dashColor: "#CBD5E1" },
];

const integratedConnections = [
  { from: "cadúnico", to: "censo" },
  { from: "censo", to: "cnis" },
  { from: "cadúnico", to: "sus" },
  { from: "cnis", to: "cras" },
  { from: "sus", to: "cras" },
  { from: "censo", to: "cras" },
  { from: "cadúnico", to: "cnis" },
  { from: "sus", to: "censo" },
  { from: "cadúnico", to: "cras" },
];

const W = 200;
const H = 100;

function getCenter(db) {
  return { cx: db.x + W / 2, cy: db.y + H / 2 };
}

export default function SilosDiagram() {
  const [integrated, setIntegrated] = useState(false);
  const [activeDb, setActiveDb] = useState(null);
  const activeData = databases.find((d) => d.id === activeDb);

  const connections = integrated ? integratedConnections : brokenConnections;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-6">
      <div className="w-full max-w-6xl">
        {/* Title */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            {integrated
              ? "Visão integrada: o que um ecossistema de dados possibilita"
              : "O Estado coleta dados. Mas consegue usá-los?"}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Slide 4 — Fragmentação e silos de dados no setor público brasileiro
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-4">
          <button
            onClick={() => setIntegrated(!integrated)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm ${
              integrated
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-slate-700 text-white hover:bg-slate-800"
            }`}
          >
            {integrated ? "← Voltar aos silos" : "Mostrar visão integrada →"}
          </button>
        </div>

        <div className="flex flex-col xl:flex-row gap-6">
          {/* SVG Diagram */}
          <div className="flex-shrink-0">
            <svg width="960" height="560" viewBox="0 0 960 560">
              {/* Background grid pattern */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" strokeWidth="0.5" />
                </pattern>
                <filter id="shadow">
                  <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.1" />
                </filter>
              </defs>
              <rect width="960" height="560" fill="url(#grid)" rx="12" />

              {/* Connections */}
              {connections.map((conn, i) => {
                const fromDb = databases.find((d) => d.id === conn.from);
                const toDb = databases.find((d) => d.id === conn.to);
                const from = getCenter(fromDb);
                const to = getCenter(toDb);

                if (integrated) {
                  return (
                    <line
                      key={i}
                      x1={from.cx}
                      y1={from.cy}
                      x2={to.cx}
                      y2={to.cy}
                      stroke="#10B981"
                      strokeWidth="2"
                      strokeOpacity="0.5"
                      style={{ transition: "all 0.6s ease" }}
                    />
                  );
                } else {
                  // Broken dashed lines with X marks
                  const midX = (from.cx + to.cx) / 2;
                  const midY = (from.cy + to.cy) / 2;
                  return (
                    <g key={i}>
                      <line
                        x1={from.cx}
                        y1={from.cy}
                        x2={to.cx}
                        y2={to.cy}
                        stroke="#CBD5E1"
                        strokeWidth="1.5"
                        strokeDasharray="6,6"
                        strokeOpacity="0.6"
                      />
                      {/* X mark at midpoint */}
                      <g transform={`translate(${midX}, ${midY})`}>
                        <circle r="10" fill="#FEE2E2" stroke="#F87171" strokeWidth="1" />
                        <line x1="-4" y1="-4" x2="4" y2="4" stroke="#EF4444" strokeWidth="2" />
                        <line x1="4" y1="-4" x2="-4" y2="4" stroke="#EF4444" strokeWidth="2" />
                      </g>
                    </g>
                  );
                }
              })}

              {/* Central hub (only in integrated mode) */}
              {integrated && (
                <g style={{ transition: "all 0.6s ease" }}>
                  <circle cx="480" cy="270" r="45" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
                  <text x="480" y="264" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700" fontFamily="system-ui">
                    ECOSSISTEMA
                  </text>
                  <text x="480" y="280" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="system-ui">
                    INTEGRADO
                  </text>
                </g>
              )}

              {/* Database cards */}
              {databases.map((db) => {
                const isActive = activeDb === db.id;
                return (
                  <g
                    key={db.id}
                    style={{ cursor: "pointer", transition: "transform 0.2s ease" }}
                    onMouseEnter={() => setActiveDb(db.id)}
                    onMouseLeave={() => setActiveDb(null)}
                    onClick={() => setActiveDb(activeDb === db.id ? null : db.id)}
                  >
                    {/* Card background */}
                    <rect
                      x={db.x}
                      y={db.y}
                      width={W}
                      height={H}
                      rx="10"
                      fill={integrated ? "#F0FDF4" : "#FFFFFF"}
                      stroke={isActive ? db.color : integrated ? "#86EFAC" : "#E2E8F0"}
                      strokeWidth={isActive ? 2.5 : 1.5}
                      filter="url(#shadow)"
                    />

                    {/* Silo cap (only in fragmented mode) */}
                    {!integrated && (
                      <rect
                        x={db.x}
                        y={db.y}
                        width={W}
                        height="32"
                        rx="10"
                        fill={db.color}
                      />
                    )}
                    {!integrated && (
                      <rect
                        x={db.x}
                        y={db.y + 22}
                        width={W}
                        height="10"
                        fill={db.color}
                      />
                    )}

                    {/* Integrated mode top bar */}
                    {integrated && (
                      <>
                        <rect x={db.x} y={db.y} width={W} height="32" rx="10" fill="#059669" />
                        <rect x={db.x} y={db.y + 22} width={W} height="10" fill="#059669" />
                      </>
                    )}

                    {/* Icon and label */}
                    <text x={db.x + 14} y={db.y + 22} fontSize="14" fontFamily="system-ui">
                      {db.icon}
                    </text>
                    <text
                      x={db.x + 34}
                      y={db.y + 22}
                      fill="#FFFFFF"
                      fontSize="13"
                      fontWeight="700"
                      fontFamily="system-ui"
                    >
                      {db.label}
                    </text>

                    {/* Subtitle */}
                    <text
                      x={db.x + W / 2}
                      y={db.y + 52}
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="10"
                      fontFamily="system-ui"
                    >
                      {db.subtitle}
                    </text>

                    {/* Stat */}
                    <text
                      x={db.x + W / 2}
                      y={db.y + 72}
                      textAnchor="middle"
                      fill={integrated ? "#047857" : "#94A3B8"}
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="system-ui"
                    >
                      {db.stat}
                    </text>

                    {/* Lock icon (fragmented) or link icon (integrated) */}
                    {!integrated ? (
                      <text x={db.x + W - 24} y={db.y + 90} fontSize="14" opacity="0.4">
                        🔒
                      </text>
                    ) : (
                      <text x={db.x + W - 24} y={db.y + 90} fontSize="14" opacity="0.6">
                        🔗
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Central question (fragmented mode) */}
              {!integrated && (
                <g>
                  <rect x="370" y="240" width="220" height="60" rx="30" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
                  <text x="480" y="265" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="700" fontFamily="system-ui">
                    Como gerar visão integrada?
                  </text>
                  <text x="480" y="280" textAnchor="middle" fill="#B45309" fontSize="10" fontFamily="system-ui">
                    ?
                  </text>
                </g>
              )}

              {/* Bottom insight bar */}
              <rect x="30" y="490" width="900" height="52" rx="8" fill={integrated ? "#ECFDF5" : "#FFF7ED"} stroke={integrated ? "#6EE7B7" : "#FDBA74"} strokeWidth="1" />
              <text x="480" y="512" textAnchor="middle" fill={integrated ? "#065F46" : "#9A3412"} fontSize="12" fontWeight="700" fontFamily="system-ui">
                {integrated
                  ? "✓ Com ecossistema: dados articulados, finalidade pública, governança e accountability"
                  : "⚠ O problema não é ausência de dados. É fragmentação, duplicidade e falta de governança."}
              </text>
              <text x="480" y="530" textAnchor="middle" fill={integrated ? "#047857" : "#C2410C"} fontSize="10.5" fontFamily="system-ui">
                {integrated
                  ? "Jannuzzi et al. (2014): articular CadÚnico, Censo e registros administrativos foi essencial para o Plano Brasil Sem Miséria"
                  : "Bases coexistem sem integração qualificada — o gestor tem dados, mas não tem visão articulada (Jannuzzi, 2016)"}
              </text>
            </svg>
          </div>

          {/* Side panel */}
          <div className="flex-1 min-w-0 xl:pt-2">
            {activeData ? (
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-5 transition-all duration-200">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{activeData.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{activeData.label}</h3>
                    <p className="text-sm text-slate-500">{activeData.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: activeData.color + "20", color: activeData.color }}>
                    {activeData.stat}
                  </div>
                </div>
                <p className="text-sm text-slate-600 mb-4">{activeData.details}</p>
                <div className="bg-slate-50 rounded-lg p-3 border-l-4" style={{ borderColor: integrated ? "#10B981" : "#F59E0B" }}>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                    {integrated ? "No ecossistema integrado" : "No cenário fragmentado"}
                  </p>
                  <p className="text-sm text-slate-700">
                    {integrated
                      ? `Os dados do ${activeData.label} podem ser cruzados com outras bases para focalização de políticas, monitoramento territorial e avaliação de resultados — desde que com finalidade definida, governança e respeito à LGPD.`
                      : `Os dados do ${activeData.label} ficam isolados em seu próprio sistema. Outros órgãos não acessam, categorias não são compatíveis, e o potencial analítico se perde em silos institucionais.`}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white/60 rounded-2xl border-2 border-dashed border-slate-300 p-6 text-center">
                <p className="text-sm text-slate-400">
                  Clique em uma base de dados para ver detalhes
                </p>
              </div>
            )}

            {/* Legend */}
            <div className="mt-4 bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Legenda</p>
              <div className="space-y-2">
                {!integrated ? (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <div className="w-8 h-0 border-t-2 border-dashed border-slate-300" />
                        <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center">
                          <span className="text-red-500 text-xs font-bold">✕</span>
                        </div>
                      </div>
                      <span className="text-xs text-slate-600">Conexão inexistente ou precária</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">🔒</span>
                      <span className="text-xs text-slate-600">Base isolada (silo)</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-0 border-t-2 border-emerald-400" />
                      <span className="text-xs text-slate-600">Conexão ativa com governança</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">🔗</span>
                      <span className="text-xs text-slate-600">Base integrada ao ecossistema</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-400 text-center">
              Prova Didática — Ponto 9 · Ecossistemas de Dados no Setor Público
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
