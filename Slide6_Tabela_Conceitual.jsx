import React, { useState } from "react";

const concepts = [
  {
    id: "infra",
    num: "01",
    label: "Infraestrutura de Dados",
    color: "#1B3A6B",
    icon: "🖥️",
    definition: "Base técnica: bancos de dados, APIs, protocolos de comunicação, mecanismos de segurança.",
    question: "Com que ferramentas os dados são armazenados e movidos?",
    examples: ["Conecta Gov", "PostgreSQL / MongoDB", "APIs REST", "Criptografia e firewalls"],
    analogy: "É o 'hardware e software' do ecossistema — sem ele, nada funciona.",
    reference: "Date (2004) — estruturação lógica e física de bancos de dados",
  },
  {
    id: "gestao",
    num: "02",
    label: "Gestão de Dados",
    color: "#2E5A8E",
    icon: "🔄",
    definition: "Ciclo de vida da informação: coleta, classificação, atualização, qualidade, retenção e descarte.",
    question: "Como o dado é mantido operacionalmente ao longo do tempo?",
    examples: ["Rotinas de atualização do CadÚnico", "Limpeza e deduplicação", "Averiguação cadastral", "Descarte conforme temporalidade"],
    analogy: "É a 'manutenção' do dado — garantir que ele continua útil e confiável.",
    reference: "Operação cotidiana dos registros administrativos públicos",
  },
  {
    id: "governanca",
    num: "03",
    label: "Governança de Dados",
    color: "#4A90C4",
    icon: "⚖️",
    definition: "Regras, papéis, finalidade, controles e mecanismos de responsabilização sobre o uso dos dados.",
    question: "Quem decide, para quê, sob quais controles e quem responde?",
    examples: ["LGPD: controlador, operador, encarregado", "Comitê Central de Governança de Dados", "Políticas de acesso e compartilhamento", "Auditoria e revisão periódica"],
    analogy: "É o 'regime institucional' — quem tem autoridade, quem presta contas.",
    reference: "Ermann, Williams & Shauf (2002) — ética computacional como condição de legitimidade",
  },
  {
    id: "ecossistema",
    num: "04",
    label: "Ecossistema de Dados",
    color: "#059669",
    icon: "🌐",
    definition: "Arranjo amplo que articula infraestrutura, gestão e governança em torno de finalidades públicas.",
    question: "Como tudo se articula para gerar valor público?",
    examples: ["Plataforma de monitoramento do PNE", "Sistema integrado de dados sociais", "Dashboards intersetoriais", "Plano Brasil Sem Miséria"],
    analogy: "É o 'todo' — a articulação das três camadas com propósito.",
    reference: "Jannuzzi et al. (2014) — articulação de registros administrativos para políticas",
  },
];

export default function ConceptTable() {
  const [active, setActive] = useState(null);
  const activeData = concepts.find((c) => c.id === active);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-6">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-5">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Quatro conceitos que não são sinônimos
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Slide 6 — Distinções conceituais fundamentais para o ecossistema de dados
          </p>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden mb-5">
          {/* Header */}
          <div className="grid grid-cols-12 bg-slate-800 text-white">
            <div className="col-span-2 p-3 text-xs font-bold uppercase tracking-wide">Conceito</div>
            <div className="col-span-3 p-3 text-xs font-bold uppercase tracking-wide">Definição</div>
            <div className="col-span-3 p-3 text-xs font-bold uppercase tracking-wide">Pergunta-chave</div>
            <div className="col-span-4 p-3 text-xs font-bold uppercase tracking-wide">Exemplos concretos</div>
          </div>

          {/* Rows */}
          {concepts.map((c, i) => (
            <div
              key={c.id}
              onClick={() => setActive(active === c.id ? null : c.id)}
              className={`grid grid-cols-12 cursor-pointer transition-all duration-200 border-b border-slate-100 ${
                active === c.id ? "bg-slate-50" : i % 2 === 0 ? "bg-white" : "bg-slate-50/50"
              } hover:bg-slate-100/70`}
            >
              <div className="col-span-2 p-3 flex items-start gap-2">
                <span className="text-lg">{c.icon}</span>
                <div>
                  <span
                    className="text-xs font-bold px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: c.color + "15", color: c.color }}
                  >
                    {c.num}
                  </span>
                  <p className="text-sm font-bold text-slate-800 mt-1 leading-tight">{c.label}</p>
                </div>
              </div>
              <div className="col-span-3 p-3">
                <p className="text-sm text-slate-600 leading-relaxed">{c.definition}</p>
              </div>
              <div className="col-span-3 p-3">
                <p className="text-sm text-slate-700 font-medium italic">{c.question}</p>
              </div>
              <div className="col-span-4 p-3">
                <div className="flex flex-wrap gap-1.5">
                  {c.examples.map((ex, j) => (
                    <span
                      key={j}
                      className="px-2 py-0.5 rounded-full text-xs"
                      style={{ backgroundColor: c.color + "12", color: c.color }}
                    >
                      {ex}
                    </span>
                  ))}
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
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{activeData.icon}</span>
                  <div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ backgroundColor: activeData.color + "15", color: activeData.color }}>
                      {activeData.num}
                    </span>
                    <h3 className="text-lg font-bold text-slate-800 mt-1">{activeData.label}</h3>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">Analogia</p>
                    <p className="text-sm text-blue-800">{activeData.analogy}</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 border-l-4" style={{ borderColor: activeData.color }}>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Referência</p>
                    <p className="text-sm text-slate-700">{activeData.reference}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/60 rounded-2xl border-2 border-dashed border-slate-300 p-6 text-center">
                <p className="text-sm text-slate-400">Clique em uma linha da tabela para ver analogia e referência bibliográfica</p>
              </div>
            )}
          </div>

          {/* Key insight */}
          <div className="lg:w-80">
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-4">
              <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-2">⚠ Erro comum no setor público</p>
              <p className="text-sm text-amber-800">
                Tratar problemas de <span className="font-bold">governança</span> como se fossem problemas de <span className="font-bold">tecnologia</span>. O gestor diz "precisamos de um sistema", quando na verdade precisa de regras, papéis e accountability.
              </p>
            </div>
            <div className="mt-4 bg-slate-800 rounded-xl p-4">
              <p className="text-xs text-slate-300 italic leading-relaxed">
                "A dimensão ética dos sistemas computacionais não é um adendo posterior: ela está embutida nas escolhas de design, nas categorias, nos acessos."
              </p>
              <p className="text-xs text-slate-400 mt-2">— Ermann, Williams & Shauf (2002)</p>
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
