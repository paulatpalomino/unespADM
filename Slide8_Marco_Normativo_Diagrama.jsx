import React, { useState } from "react";

const layers = [
  {
    id: "cf88",
    level: 0,
    label: "Constituição Federal de 1988",
    shortLabel: "CF/88",
    color: "#1B3A6B",
    lightColor: "#E8EDF4",
    borderColor: "#1B3A6B",
    icon: "⚖️",
    articles: [
      { ref: "Art. 5º, X", text: "Inviolabilidade da intimidade, vida privada, honra e imagem" },
      { ref: "Art. 5º, XII", text: "Inviolabilidade do sigilo de dados" },
      { ref: "Art. 5º, LXXIX", text: "Proteção de dados pessoais como direito fundamental (EC 115/2022)" },
      { ref: "Art. 37", text: "Princípios da administração pública: legalidade, impessoalidade, publicidade, eficiência" },
    ],
    keyInsight: "A proteção de dados foi elevada a direito fundamental autônomo pela EC 115/2022. Isso muda o patamar: não é preferência de política pública, é garantia constitucional.",
  },
  {
    id: "lgpd",
    level: 1,
    label: "Lei Geral de Proteção de Dados",
    shortLabel: "LGPD — Lei 13.709/2018",
    color: "#2E5A8E",
    lightColor: "#EAF0F7",
    borderColor: "#2E5A8E",
    icon: "🛡️",
    articles: [
      { ref: "Art. 6º", text: "Princípios: finalidade, adequação, necessidade, transparência, não discriminação" },
      { ref: "Arts. 23-32", text: "Regras específicas para o setor público" },
      { ref: "Art. 20", text: "Direito à revisão de decisões automatizadas" },
      { ref: "Art. 37-38", text: "Relatório de impacto à proteção de dados pessoais" },
    ],
    roles: [
      { role: "Controlador", desc: "Decide sobre o tratamento de dados" },
      { role: "Operador", desc: "Executa o tratamento por conta do controlador" },
      { role: "Encarregado (DPO)", desc: "Canal entre controlador, titulares e ANPD" },
    ],
    keyInsight: "No setor público, a LGPD permite tratamento de dados para políticas públicas (art. 23), mas exige finalidade pública específica, informação ao titular e segurança.",
  },
  {
    id: "lai",
    level: 1,
    label: "Lei de Acesso à Informação",
    shortLabel: "LAI — Lei 12.527/2011",
    color: "#3D7AB5",
    lightColor: "#ECF3F9",
    borderColor: "#3D7AB5",
    icon: "📂",
    articles: [
      { ref: "Art. 3º", text: "Publicidade como regra, sigilo como exceção" },
      { ref: "Art. 8º", text: "Transparência ativa: divulgação proativa de informações" },
      { ref: "Art. 31", text: "Proteção de informações pessoais: acesso restrito a agentes autorizados" },
    ],
    keyInsight: "Transparência ≠ exposição. A LAI garante publicidade das ações do Estado, mas protege dados pessoais. Essa tensão é constitutiva e deve ser gerida, não eliminada.",
  },
  {
    id: "lgd",
    level: 2,
    label: "Lei de Governo Digital",
    shortLabel: "Lei 14.129/2021",
    color: "#4A90C4",
    lightColor: "#EDF4FA",
    borderColor: "#4A90C4",
    icon: "🏛️",
    articles: [
      { ref: "Art. 3º, VI", text: "Interoperabilidade de sistemas como princípio" },
      { ref: "Art. 29", text: "Compartilhamento de dados entre órgãos deve respeitar LGPD" },
      { ref: "Art. 40", text: "Base Nacional de Serviços Públicos" },
    ],
    keyInsight: "Determina que a prestação de serviços públicos digitais observe interoperabilidade e proteção de dados. Liga eficiência digital a garantias jurídicas.",
  },
  {
    id: "decreto",
    level: 3,
    label: "Decreto de Compartilhamento de Dados",
    shortLabel: "Decreto 10.046/2019",
    color: "#6BAED6",
    lightColor: "#F0F7FB",
    borderColor: "#6BAED6",
    icon: "🔄",
    articles: [
      { ref: "Art. 2º", text: "Três categorias de compartilhamento: amplo, restrito e específico" },
      { ref: "Art. 21", text: "Comitê Central de Governança de Dados" },
      { ref: "Art. 11", text: "Catálogo de bases de dados: transparência sobre o que existe" },
    ],
    categories: [
      { cat: "Amplo", desc: "Sem restrição de acesso entre órgãos (dados não pessoais)", color: "#4CAF50" },
      { cat: "Restrito", desc: "Dados pessoais — exige justificativa de finalidade", color: "#FF9800" },
      { cat: "Específico", desc: "Dados sigilosos — requer ato formal e controle rígido", color: "#F44336" },
    ],
    keyInsight: "Operacionaliza a governança de dados no governo federal. O Comitê Central define padrões, catálogos e regras de compartilhamento entre órgãos.",
  },
];

export default function NormativeLayers() {
  const [active, setActive] = useState(null);
  const activeData = layers.find(l => l.id === active);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-6">
      <div className="w-full max-w-6xl">
        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Marco Normativo Brasileiro para Governança de Dados Públicos
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Slide 8 — Camadas normativas que enquadram o ecossistema de dados no setor público
          </p>
        </div>

        <div className="flex flex-col xl:flex-row gap-6">
          {/* Left: Cascade diagram */}
          <div className="flex-shrink-0 w-full xl:w-auto">
            <div className="relative flex flex-col items-center">
              {/* CF/88 - Full width top */}
              <LayerCard
                layer={layers[0]}
                isActive={active === "cf88"}
                onClick={() => setActive(active === "cf88" ? null : "cf88")}
                width="w-full max-w-xl"
              />

              {/* Arrow */}
              <Arrow />

              {/* LGPD + LAI side by side */}
              <div className="flex gap-4 w-full max-w-xl">
                <div className="flex-1">
                  <LayerCard
                    layer={layers[1]}
                    isActive={active === "lgpd"}
                    onClick={() => setActive(active === "lgpd" ? null : "lgpd")}
                    width="w-full"
                    compact
                  />
                </div>
                <div className="flex-1">
                  <LayerCard
                    layer={layers[2]}
                    isActive={active === "lai"}
                    onClick={() => setActive(active === "lai" ? null : "lai")}
                    width="w-full"
                    compact
                  />
                </div>
              </div>

              {/* Arrow */}
              <Arrow />

              {/* Lei de Governo Digital */}
              <LayerCard
                layer={layers[3]}
                isActive={active === "lgd"}
                onClick={() => setActive(active === "lgd" ? null : "lgd")}
                width="w-full max-w-xl"
              />

              {/* Arrow */}
              <Arrow />

              {/* Decreto */}
              <LayerCard
                layer={layers[4]}
                isActive={active === "decreto"}
                onClick={() => setActive(active === "decreto" ? null : "decreto")}
                width="w-full max-w-xl"
              />

              {/* Bottom note */}
              <div className="mt-5 bg-amber-50 border border-amber-300 rounded-xl px-5 py-3 max-w-xl w-full">
                <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-1">⚠ Lógica do esquema</p>
                <p className="text-sm text-amber-800">
                  Cada camada inferior opera <span className="font-semibold">dentro dos limites</span> da camada superior.
                  O Decreto 10.046 não pode violar a LGPD. A LGPD não pode violar a Constituição.
                  Governança de dados no setor público é, antes de tudo, uma questão de <span className="font-semibold">hierarquia normativa</span>.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Detail panel */}
          <div className="flex-1 min-w-0 xl:sticky xl:top-6 xl:self-start">
            {activeData ? (
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 transition-all duration-200">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{activeData.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{activeData.label}</h3>
                    <p className="text-sm text-slate-500">{activeData.shortLabel}</p>
                  </div>
                </div>

                {/* Articles */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Dispositivos-chave</p>
                  <div className="space-y-2">
                    {activeData.articles.map((a, i) => (
                      <div key={i} className="flex gap-2">
                        <span className="text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 whitespace-nowrap h-fit mt-0.5">
                          {a.ref}
                        </span>
                        <span className="text-sm text-slate-700">{a.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Roles (LGPD only) */}
                {activeData.roles && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Papéis definidos</p>
                    <div className="space-y-1.5">
                      {activeData.roles.map((r, i) => (
                        <div key={i} className="flex gap-2 items-baseline">
                          <span className="text-sm font-semibold" style={{ color: activeData.color }}>{r.role}:</span>
                          <span className="text-sm text-slate-600">{r.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Categories (Decreto only) */}
                {activeData.categories && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Categorias de compartilhamento</p>
                    <div className="space-y-2">
                      {activeData.categories.map((c, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-3 h-3 rounded-full mt-1 flex-shrink-0" style={{ backgroundColor: c.color }} />
                          <div>
                            <span className="text-sm font-semibold text-slate-700">{c.cat}: </span>
                            <span className="text-sm text-slate-600">{c.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key insight */}
                <div className="mt-4 bg-slate-50 rounded-lg p-3 border-l-4" style={{ borderColor: activeData.color }}>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Para a aula</p>
                  <p className="text-sm text-slate-700">{activeData.keyInsight}</p>
                </div>
              </div>
            ) : (
              <div className="bg-white/60 rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center">
                <p className="text-slate-400 text-sm">Clique em uma camada normativa para ver dispositivos, papéis e insights para a aula</p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-400 text-center">
          Prova Didática — Ponto 9 · Ecossistemas de Dados no Setor Público
        </p>
      </div>
    </div>
  );
}

function LayerCard({ layer, isActive, onClick, width, compact }) {
  return (
    <div
      onClick={onClick}
      className={`${width} cursor-pointer rounded-xl border-2 transition-all duration-200 ${
        isActive ? "shadow-lg scale-[1.02]" : "shadow-sm hover:shadow-md"
      } ${compact ? "px-4 py-3" : "px-5 py-4"}`}
      style={{
        borderColor: isActive ? layer.color : layer.borderColor + "60",
        backgroundColor: isActive ? layer.lightColor : "#FFFFFF",
      }}
    >
      <div className="flex items-center gap-3">
        <span className={compact ? "text-lg" : "text-xl"}>{layer.icon}</span>
        <div className="min-w-0">
          <h3 className={`font-bold text-slate-800 ${compact ? "text-sm" : "text-base"} leading-tight`}>
            {compact ? layer.shortLabel : layer.label}
          </h3>
          {!compact && (
            <p className="text-xs text-slate-500 mt-0.5">{layer.shortLabel}</p>
          )}
        </div>
        <div className="ml-auto flex-shrink-0">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: layer.color }}
          />
        </div>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex flex-col items-center my-1.5">
      <div className="w-0.5 h-4 bg-slate-300" />
      <svg width="12" height="8" viewBox="0 0 12 8" className="-mt-px">
        <path d="M0 0 L6 8 L12 0" fill="#CBD5E1" />
      </svg>
    </div>
  );
}
