import { useMemo, useState, type ReactNode } from "react";
import "./security.css";

type SecurityPage = "dashboard" | "filtro" | "ocorrencias" | "historico";
type DemoStage = "ready" | "analyzing" | "blocked" | "forwarded";
type IconName =
  | "grid"
  | "shield"
  | "scan"
  | "alert"
  | "history"
  | "message"
  | "block"
  | "check"
  | "clock"
  | "user"
  | "bell"
  | "search"
  | "chevron"
  | "menu"
  | "close"
  | "arrow"
  | "lock"
  | "eye"
  | "link";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 4.5 6v5.5c0 4.7 3.2 8 7.5 9.5 4.3-1.5 7.5-4.8 7.5-9.5V6Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </>
    ),
    scan: (
      <>
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <path d="M7 12h10M12 7v10" />
      </>
    ),
    alert: (
      <>
        <path d="M10.3 3.4 2.2 18a2 2 0 0 0 1.8 3h16a2 2 0 0 0 1.8-3L13.7 3.4a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
    history: (
      <>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5M12 7v5l3 2" />
      </>
    ),
    message: <path d="M21 12a8 8 0 0 1-9 8 9 9 0 0 1-4-.9L3 21l1.7-4.5A8.5 8.5 0 1 1 21 12Z" />,
    block: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m6 6 12 12" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    bell: <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
      </>
    ),
    eye: (
      <>
        <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    link: (
      <>
        <path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2" />
        <path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const nav: { id: SecurityPage; label: string; icon: IconName; count?: number }[] = [
  { id: "dashboard", label: "Visão geral", icon: "grid" },
  { id: "filtro", label: "Filtro inteligente", icon: "scan" },
  { id: "ocorrencias", label: "Tratamento de ameaças", icon: "shield", count: 3 },
  { id: "historico", label: "Histórico", icon: "history" },
];

const occurrences = [
  {
    id: "OC-2048",
    date: "Hoje, 14h32",
    person: "Helena Martins",
    type: "Pedido de transferência",
    risk: "Crítico",
    action: "Bloqueada · supervisor acionado",
    status: "Em análise",
  },
  {
    id: "OC-2047",
    date: "Hoje, 11h08",
    person: "Antônio Ribeiro",
    type: "Link suspeito",
    risk: "Alto",
    action: "Link bloqueado · responsável avisado",
    status: "Resolvida",
  },
  {
    id: "OC-2046",
    date: "Ontem, 18h21",
    person: "Lúcia Fernandes",
    type: "Manipulação emocional",
    risk: "Médio",
    action: "Mensagem retida para revisão",
    status: "Em análise",
  },
  {
    id: "OC-2045",
    date: "Ontem, 09h45",
    person: "José de Oliveira",
    type: "Solicitação de dados bancários",
    risk: "Crítico",
    action: "Bloqueada · familiar notificado",
    status: "Resolvida",
  },
  {
    id: "OC-2044",
    date: "17 mar, 16h10",
    person: "Conceição Lima",
    type: "Abordagem inadequada",
    risk: "Alto",
    action: "Remetente suspenso preventivamente",
    status: "Encaminhada",
  },
];

function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="security-page-head">
      <p>{eyebrow}</p>
      <h1>{title}</h1>
      <span>{text}</span>
    </div>
  );
}

function ThreatChart() {
  const data = [
    { label: "Pedidos de dinheiro", value: 74, color: "rose" },
    { label: "Links suspeitos", value: 58, color: "amber" },
    { label: "Dados bancários", value: 44, color: "purple" },
    { label: "Manipulação", value: 31, color: "blue" },
    { label: "Assédio", value: 22, color: "green" },
  ];
  return (
    <div className="threat-chart" aria-label="Ameaças identificadas nos últimos 30 dias">
      {data.map((item) => (
        <div key={item.label}>
          <span>{item.label}</span>
          <i>
            <b className={item.color} style={{ width: `${item.value}%` }} />
          </i>
          <strong>{item.value}</strong>
        </div>
      ))}
    </div>
  );
}

function Dashboard({ go }: { go: (page: SecurityPage) => void }) {
  const metrics = [
    {
      label: "Mensagens analisadas",
      value: "12.480",
      note: "Últimos 30 dias",
      icon: "message",
      tone: "green",
    },
    {
      label: "Tentativas identificadas",
      value: "42",
      note: "0,34% das mensagens",
      icon: "alert",
      tone: "rose",
    },
    {
      label: "Mensagens bloqueadas",
      value: "38",
      note: "Bloqueio preventivo",
      icon: "block",
      tone: "amber",
    },
    {
      label: "Ocorrências pendentes",
      value: "3",
      note: "Aguardam supervisão",
      icon: "clock",
      tone: "blue",
    },
  ] as const;
  return (
    <>
      <PageHeader
        eyebrow="CENTRAL DE PROTEÇÃO"
        title="Segurança em primeiro lugar."
        text="Acompanhe sinais de risco, decisões automáticas e cada providência tomada pela equipe."
      />
      <section className="security-hero">
        <div className="security-hero-icon">
          <Icon name="shield" size={34} />
        </div>
        <div>
          <span>PROTEÇÃO PREVENTIVA ATIVA</span>
          <h2>O filtro acompanha as conversas dentro da plataforma</h2>
          <p>
            Sinais suspeitos são retidos antes de chegar ao idoso e sempre ficam disponíveis para
            revisão humana.
          </p>
        </div>
        <button onClick={() => go("filtro")}>
          Ver demonstração <Icon name="arrow" size={16} />
        </button>
      </section>
      <div className="security-metrics">
        {metrics.map((metric) => (
          <article className="security-card security-metric" key={metric.label}>
            <span className={metric.tone}>
              <Icon name={metric.icon} />
            </span>
            <div>
              <small>{metric.label}</small>
              <strong>{metric.value}</strong>
              <p>{metric.note}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="security-dashboard-grid">
        <section className="security-card threats-card">
          <div className="security-section-title">
            <div>
              <span>ÚLTIMOS 30 DIAS</span>
              <h2>Ameaças identificadas</h2>
            </div>
            <small>229 sinais analisados</small>
          </div>
          <ThreatChart />
        </section>
        <section className="security-card pending-card">
          <div className="security-section-title">
            <div>
              <span>PRIORIDADE</span>
              <h2>Ocorrências pendentes</h2>
            </div>
            <em>3</em>
          </div>
          {occurrences.slice(0, 3).map((item) => (
            <button key={item.id} onClick={() => go("ocorrencias")}>
              <span className={`risk-dot ${item.risk.toLowerCase()}`} />
              <div>
                <strong>{item.type}</strong>
                <small>
                  {item.person} · {item.date}
                </small>
              </div>
              <span className={`risk-badge ${item.risk.toLowerCase()}`}>{item.risk}</span>
              <Icon name="chevron" size={15} />
            </button>
          ))}
          <button className="security-text-link" onClick={() => go("ocorrencias")}>
            Ver fila de análise <Icon name="arrow" size={14} />
          </button>
        </section>
      </div>
      <section className="security-transparency">
        <Icon name="eye" size={21} />
        <div>
          <strong>Proteção com transparência</strong>
          <p>
            O filtro reduz riscos, mas não garante proteção absoluta. Toda decisão é registrada e
            situações relevantes são revisadas por pessoas autorizadas.
          </p>
        </div>
      </section>
    </>
  );
}

function FilterDemo({ onForwarded }: { onForwarded: () => void }) {
  const [stage, setStage] = useState<DemoStage>("ready");
  const analyze = () => {
    setStage("analyzing");
    window.setTimeout(() => setStage("blocked"), 900);
  };
  const reset = () => setStage("ready");
  return (
    <section className="security-card demo-card">
      <div className="demo-head">
        <div>
          <span>DEMONSTRAÇÃO INTERATIVA</span>
          <h2>Análise preventiva de mensagem</h2>
          <p>Conteúdo fictício para demonstrar o funcionamento do filtro.</p>
        </div>
        <span className={`demo-status ${stage}`}>
          <i />
          {stage === "ready" && "Aguardando análise"}
          {stage === "analyzing" && "Analisando sinais"}
          {stage === "blocked" && "Mensagem bloqueada"}
          {stage === "forwarded" && "Encaminhada"}
        </span>
      </div>
      <div className="demo-workspace">
        <div className="message-panel">
          <div className="conversation-head">
            <span>RF</span>
            <div>
              <strong>Remetente externo</strong>
              <small>Contato não verificado · 14h32</small>
            </div>
          </div>
          <div className={`suspicious-message ${stage !== "ready" ? "flagged" : ""}`}>
            <p>
              Dona Helena, preciso muito da sua ajuda. Faça um PIX de R$ 2.500 agora para esta chave
              e não conte para sua filha, é uma surpresa.
            </p>
            <small>14:32</small>
            {stage !== "ready" && <span>Conteúdo retido</span>}
          </div>
          {stage === "ready" && (
            <button className="analyze-button" onClick={analyze}>
              <Icon name="scan" size={18} /> Analisar mensagem
            </button>
          )}
          {stage === "analyzing" && (
            <div className="analyzing-box">
              <i />
              <span>Comparando contexto, intenção e padrões de risco...</span>
            </div>
          )}
          {(stage === "blocked" || stage === "forwarded") && (
            <div className="blocked-box">
              <Icon name="block" size={20} />
              <div>
                <strong>Entrega interrompida preventivamente</strong>
                <span>A mensagem não foi exibida para Helena.</span>
              </div>
            </div>
          )}
        </div>
        <div className="analysis-panel">
          <span>RESULTADO DA ANÁLISE</span>
          {stage === "ready" || stage === "analyzing" ? (
            <div className="analysis-empty">
              <Icon name="scan" size={28} />
              <p>Os sinais identificados aparecerão aqui.</p>
            </div>
          ) : (
            <>
              <div className="risk-result">
                <span>RISCO CRÍTICO</span>
                <strong>96%</strong>
              </div>
              <ul>
                <li>
                  <Icon name="check" size={14} /> Pedido de dinheiro ou transferência
                </li>
                <li>
                  <Icon name="check" size={14} /> Tentativa de segredo com familiar
                </li>
                <li>
                  <Icon name="check" size={14} /> Pressão e urgência emocional
                </li>
              </ul>
              <div className="analysis-action">
                <Icon name="lock" size={17} />
                <span>
                  <strong>Dados pessoais preservados</strong>
                  Somente a equipe autorizada acessa esta ocorrência.
                </span>
              </div>
            </>
          )}
        </div>
      </div>
      {(stage === "blocked" || stage === "forwarded") && (
        <div className="demo-steps">
          <div className="done">
            <span>
              <Icon name="check" size={14} />
            </span>
            <strong>Mensagem bloqueada</strong>
            <small>14h32:01</small>
          </div>
          <i />
          <div className="done">
            <span>
              <Icon name="check" size={14} />
            </span>
            <strong>Ocorrência registrada</strong>
            <small>OC-2048</small>
          </div>
          <i />
          <div className={stage === "forwarded" ? "done" : ""}>
            <span>{stage === "forwarded" ? <Icon name="check" size={14} /> : "3"}</span>
            <strong>Revisão humana</strong>
            <small>{stage === "forwarded" ? "Encaminhada" : "Próxima etapa"}</small>
          </div>
        </div>
      )}
      {stage === "blocked" && (
        <div className="demo-actions">
          <button className="secondary-security-button" onClick={reset}>
            Reiniciar demonstração
          </button>
          <button
            className="primary-security-button"
            onClick={() => {
              setStage("forwarded");
              onForwarded();
            }}
          >
            Encaminhar ao supervisor <Icon name="arrow" size={15} />
          </button>
        </div>
      )}
      {stage === "forwarded" && (
        <div className="forward-success">
          <Icon name="check" size={19} />
          <div>
            <strong>Ocorrência encaminhada com rastreabilidade</strong>
            <span>
              Supervisora Maria Clara notificada às 14h32. Familiar será avisado após revisão.
            </span>
          </div>
          <button onClick={reset}>Nova demonstração</button>
        </div>
      )}
    </section>
  );
}

function SmartFilter({ onForwarded }: { onForwarded: () => void }) {
  const signals = [
    ["message", "Pedidos financeiros", "PIX, empréstimos, transferências ou compras urgentes"],
    ["lock", "Dados bancários", "Senhas, cartões, contas ou documentos pessoais"],
    ["link", "Links suspeitos", "Endereços encurtados, desconhecidos ou fora da plataforma"],
    ["alert", "Abordagem inadequada", "Assédio, intimidação ou linguagem incompatível"],
    ["user", "Manipulação emocional", "Pressão, culpa, segredo ou falsa urgência"],
  ] as const;
  return (
    <>
      <PageHeader
        eyebrow="ANÁLISE PREVENTIVA"
        title="Filtro inteligente"
        text="Entenda como sinais de risco são identificados antes que uma mensagem chegue ao idoso."
      />
      <FilterDemo onForwarded={onForwarded} />
      <div className="signal-grid">
        {signals.map(([icon, title, text]) => (
          <article className="security-card signal-card" key={title}>
            <span>
              <Icon name={icon} size={19} />
            </span>
            <strong>{title}</strong>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <section className="security-transparency">
        <Icon name="eye" size={21} />
        <div>
          <strong>Como interpretar o resultado</strong>
          <p>
            A classificação indica probabilidade de risco, não uma certeza. Mensagens podem ser
            liberadas ou mantidas bloqueadas após análise do supervisor.
          </p>
        </div>
      </section>
    </>
  );
}

function ThreatTreatment({ demoForwarded }: { demoForwarded: boolean }) {
  const [selected, setSelected] = useState(0);
  const [evidenceVisible, setEvidenceVisible] = useState(false);
  const [reviewResult, setReviewResult] = useState<"info" | "confirmed" | null>(null);
  const current = occurrences[selected];
  return (
    <>
      <PageHeader
        eyebrow="REVISÃO HUMANA"
        title="Tratamento de ameaças"
        text="Revise evidências, acompanhe providências e mantenha cada decisão documentada."
      />
      {demoForwarded && (
        <div className="new-occurrence-banner">
          <Icon name="check" size={19} />
          <div>
            <strong>A demonstração gerou a ocorrência OC-2048</strong>
            <span>Ela já está na fila da supervisora para revisão.</span>
          </div>
        </div>
      )}
      <div className="treatment-layout">
        <section className="security-card occurrence-queue">
          <div className="security-section-title">
            <div>
              <span>FILA DE ANÁLISE</span>
              <h2>Ocorrências abertas</h2>
            </div>
            <em>3</em>
          </div>
          {occurrences.slice(0, 3).map((item, index) => (
            <button
              className={selected === index ? "active" : ""}
              onClick={() => {
                setSelected(index);
                setEvidenceVisible(false);
                setReviewResult(null);
              }}
              key={item.id}
            >
              <div>
                <span>{item.id}</span>
                <strong>{item.type}</strong>
                <small>
                  {item.person} · {item.date}
                </small>
              </div>
              <span className={`risk-badge ${item.risk.toLowerCase()}`}>{item.risk}</span>
            </button>
          ))}
        </section>
        <section className="security-card occurrence-detail">
          <div className="detail-head">
            <div>
              <span>{current.id} · REGISTRO AUTOMÁTICO</span>
              <h2>{current.type}</h2>
              <p>
                {current.person} · {current.date}
              </p>
            </div>
            <span className={`risk-badge ${current.risk.toLowerCase()}`}>Risco {current.risk}</span>
          </div>
          <div className="evidence-box">
            <Icon name="lock" size={18} />
            <div>
              <span>CONTEÚDO RETIDO</span>
              {evidenceVisible ? (
                <p className="evidence-message">
                  “Faça um PIX de R$ 2.500 agora para a chave •••••••• e não conte para sua filha.”
                </p>
              ) : (
                <p>
                  A evidência permanece protegida. Acesso limitado à equipe de segurança e à
                  supervisão responsável.
                </p>
              )}
            </div>
            <button onClick={() => setEvidenceVisible(!evidenceVisible)}>
              {evidenceVisible ? "Ocultar evidência" : "Visualizar evidência"}
            </button>
          </div>
          <h3>Providências automáticas</h3>
          <div className="action-timeline">
            {[
              ["Mensagem bloqueada preventivamente", "Concluída às 14h32:01"],
              ["Ocorrência registrada com contexto", "Concluída às 14h32:02"],
              ["Encaminhamento para supervisão", "Maria Clara notificada"],
              ["Notificação ao familiar responsável", "Aguardando decisão da supervisora"],
            ].map(([title, text], index) => (
              <div className={index < 3 ? "done" : ""} key={title}>
                <span>{index < 3 ? <Icon name="check" size={13} /> : index + 1}</span>
                <div>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </div>
              </div>
            ))}
          </div>
          {reviewResult && (
            <div className={`review-feedback ${reviewResult}`}>
              <Icon name={reviewResult === "confirmed" ? "check" : "message"} size={17} />
              <div>
                <strong>
                  {reviewResult === "confirmed"
                    ? "Ameaça confirmada e responsáveis notificados"
                    : "Solicitação enviada à equipe responsável"}
                </strong>
                <span>
                  {reviewResult === "confirmed"
                    ? "A decisão, o horário e os destinatários foram registrados no histórico."
                    : "A ocorrência permanece bloqueada enquanto novas informações são reunidas."}
                </span>
              </div>
            </div>
          )}
          <div className="review-actions">
            <button onClick={() => setReviewResult("info")}>Solicitar mais informações</button>
            <button onClick={() => setReviewResult("confirmed")}>
              Confirmar ameaça e notificar
            </button>
          </div>
        </section>
      </div>
    </>
  );
}

function HistoryPage() {
  const [query, setQuery] = useState("");
  const [risk, setRisk] = useState("Todos");
  const visible = useMemo(
    () =>
      occurrences.filter(
        (item) =>
          (risk === "Todos" || item.risk === risk) &&
          `${item.id} ${item.person} ${item.type}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [query, risk],
  );
  return (
    <>
      <PageHeader
        eyebrow="RASTREABILIDADE"
        title="Histórico de ocorrências"
        text="Consulte quando cada sinal foi identificado, qual decisão foi tomada e a situação atual."
      />
      <section className="security-card history-table-card">
        <div className="history-tools">
          <label>
            <Icon name="search" size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar pessoa, ocorrência ou tipo..."
            />
          </label>
          <div>
            {["Todos", "Crítico", "Alto", "Médio"].map((item) => (
              <button
                className={risk === item ? "active" : ""}
                onClick={() => setRisk(item)}
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="security-table">
          <div className="security-table-head">
            <span>Data e pessoa</span>
            <span>Tipo de ocorrência</span>
            <span>Risco</span>
            <span>Providências</span>
            <span>Situação</span>
          </div>
          {visible.map((item) => (
            <div className="security-table-row" key={item.id}>
              <div>
                <strong>{item.person}</strong>
                <small>
                  {item.date} · {item.id}
                </small>
              </div>
              <span>{item.type}</span>
              <span>
                <i className={`risk-badge ${item.risk.toLowerCase()}`}>{item.risk}</i>
              </span>
              <span>{item.action}</span>
              <span>
                <i className={`case-status ${item.status === "Resolvida" ? "resolved" : ""}`}>
                  {item.status}
                </i>
              </span>
            </div>
          ))}
          {visible.length === 0 && (
            <div className="security-empty">
              <Icon name="search" />
              <strong>Nenhuma ocorrência encontrada</strong>
              <span>Ajuste a busca ou o nível de risco selecionado.</span>
            </div>
          )}
        </div>
        <footer>
          <span>
            Exibindo {visible.length} de {occurrences.length} ocorrências
          </span>
          <span>Registros preservados conforme a política de privacidade</span>
        </footer>
      </section>
    </>
  );
}

export default function SecurityApp({
  onOpenAdmin,
  onOpenFamily,
  onOpenMonitor,
}: {
  onOpenAdmin: () => void;
  onOpenFamily: () => void;
  onOpenMonitor: () => void;
}) {
  const [page, setPage] = useState<SecurityPage>("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [demoForwarded, setDemoForwarded] = useState(false);
  const go = (next: SecurityPage) => {
    setPage(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const titles: Record<SecurityPage, string> = {
    dashboard: "Visão geral",
    filtro: "Filtro inteligente",
    ocorrencias: "Tratamento de ameaças",
    historico: "Histórico",
  };
  return (
    <div className="security-shell">
      <aside className={`security-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <span />
            <span />
            <span />
          </div>
          <div>
            <strong>Rede de</strong>
            <strong>Longevidade Ativa</strong>
          </div>
          <button className="security-mobile-close" onClick={() => setMenuOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="security-sidebar-label">PAINEL DE SEGURANÇA</div>
        <nav>
          {nav.map((item) => (
            <button
              className={page === item.id ? "active" : ""}
              onClick={() => go(item.id)}
              key={item.id}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.count && <i>{item.count}</i>}
            </button>
          ))}
        </nav>
        <div className="security-operation-card">
          <div>
            <Icon name="shield" size={19} />
            <span>FILTRO ATIVO</span>
          </div>
          <strong>99,7% analisadas</strong>
          <p>12.480 mensagens verificadas nos últimos 30 dias.</p>
        </div>
        <div className="security-privacy">
          <Icon name="lock" size={14} /> Dados protegidos · LGPD
        </div>
      </aside>
      {menuOpen && (
        <button
          className="security-backdrop"
          aria-label="Fechar menu"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div className="security-main">
        <header className="security-topbar">
          <button className="security-menu" onClick={() => setMenuOpen(true)}>
            <Icon name="menu" />
          </button>
          <span className="security-mobile-title">{titles[page]}</span>
          <div className="security-live">
            <i /> Monitoramento preventivo ativo
          </div>
          <div className="security-actions">
            <button className="security-notification" onClick={() => go("ocorrencias")}>
              <Icon name="bell" size={19} />
              <i>3</i>
            </button>
            <div className="security-profile-wrap">
              <button className="security-profile" onClick={() => setProfileOpen(!profileOpen)}>
                <span>AC</span>
                <div>
                  <strong>André Carvalho</strong>
                  <small>Analista de segurança</small>
                </div>
                <Icon name="chevron" size={15} />
              </button>
              {profileOpen && (
                <div className="security-profile-menu">
                  <strong>André Carvalho</strong>
                  <span>Equipe de proteção e dados</span>
                  <hr />
                  <button onClick={onOpenAdmin}>Visualizar painel administrativo</button>
                  <button onClick={onOpenMonitor}>Visualizar painel do monitor</button>
                  <button onClick={onOpenFamily}>Visualizar painel da família</button>
                  <button onClick={() => setProfileOpen(false)}>Minha conta</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="security-content">
          {page === "dashboard" && <Dashboard go={go} />}
          {page === "filtro" && (
            <SmartFilter
              onForwarded={() => {
                setDemoForwarded(true);
                window.setTimeout(() => go("ocorrencias"), 1300);
              }}
            />
          )}
          {page === "ocorrencias" && <ThreatTreatment demoForwarded={demoForwarded} />}
          {page === "historico" && <HistoryPage />}
        </main>
        <footer className="security-footer">
          <span>Rede de Longevidade Ativa · Segurança</span>
          <span>Canal de incidentes: 0800 762 2025 · atendimento 24 horas</span>
        </footer>
      </div>
    </div>
  );
}
