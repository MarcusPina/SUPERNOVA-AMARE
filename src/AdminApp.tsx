import { useMemo, useState, type ReactNode } from "react";

type AdminPage = "dashboard" | "idosos" | "academico" | "profissionais" | "grupos" | "atividades";
type IconName =
  | "grid"
  | "elder"
  | "university"
  | "professional"
  | "groups"
  | "calendar"
  | "bell"
  | "search"
  | "plus"
  | "menu"
  | "close"
  | "chevron"
  | "trend"
  | "check"
  | "clock"
  | "alert"
  | "more"
  | "download"
  | "filter"
  | "location"
  | "arrow";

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
    elder: (
      <>
        <circle cx="12" cy="7" r="3" />
        <path d="M8 21v-5a4 4 0 0 1 8 0v5M15 12l3 3M18 15v6M7 14l-2 3" />
      </>
    ),
    university: (
      <>
        <path d="m3 9 9-5 9 5-9 5Z" />
        <path d="M7 12v5c3 2 7 2 10 0v-5M21 9v7" />
      </>
    ),
    professional: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2M9 14l3 3 3-3" />
      </>
    ),
    groups: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="10" r="2.5" />
        <path d="M3 21v-2a6 6 0 0 1 12 0v2M15 15a5 5 0 0 1 6 4.8V21" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    trend: (
      <>
        <path d="m3 17 6-6 4 4 8-9" />
        <path d="M15 6h6v6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    alert: (
      <>
        <path d="M10.3 3.4 2.2 18a2 2 0 0 0 1.8 3h16a2 2 0 0 0 1.8-3L13.7 3.4a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
    more: (
      <>
        <circle cx="5" cy="12" r="1" fill="currentColor" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <circle cx="19" cy="12" r="1" fill="currentColor" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
      </>
    ),
    filter: <path d="M4 6h16M7 12h10M10 18h4" />,
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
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

const nav: { id: AdminPage; label: string; icon: IconName }[] = [
  { id: "dashboard", label: "Visão geral", icon: "grid" },
  { id: "idosos", label: "Idosos", icon: "elder" },
  { id: "academico", label: "Universidades e estudantes", icon: "university" },
  { id: "profissionais", label: "Profissionais", icon: "professional" },
  { id: "grupos", label: "Grupos", icon: "groups" },
  { id: "atividades", label: "Controle de atividades", icon: "calendar" },
];

const seniors = [
  {
    name: "Helena Martins",
    initials: "HM",
    age: "78 anos",
    group: "Grupo Ipê",
    contact: "Marina Silva",
    status: "Ativo",
    tone: "green",
  },
  {
    name: "Antônio Ribeiro",
    initials: "AR",
    age: "82 anos",
    group: "Grupo Aurora",
    contact: "Carlos Ribeiro",
    status: "Atenção",
    tone: "amber",
  },
  {
    name: "Lúcia Fernandes",
    initials: "LF",
    age: "74 anos",
    group: "Grupo Ipê",
    contact: "Paula Fernandes",
    status: "Ativo",
    tone: "green",
  },
  {
    name: "José de Oliveira",
    initials: "JO",
    age: "80 anos",
    group: "Grupo Horizonte",
    contact: "Ana Oliveira",
    status: "Pausado",
    tone: "gray",
  },
  {
    name: "Conceição Lima",
    initials: "CL",
    age: "76 anos",
    group: "Grupo Aurora",
    contact: "Rafael Lima",
    status: "Ativo",
    tone: "green",
  },
];

const academic = [
  {
    name: "Universidade Federal de Minas Gerais",
    initials: "UF",
    age: "Instituição parceira",
    group: "42 estudantes",
    contact: "Prof. Ana Beatriz",
    status: "Ativa",
    tone: "green",
  },
  {
    name: "PUC Minas",
    initials: "PU",
    age: "Instituição parceira",
    group: "28 estudantes",
    contact: "Prof. Ricardo Alves",
    status: "Ativa",
    tone: "green",
  },
  {
    name: "Lucas Almeida",
    initials: "LA",
    age: "Fisioterapia · 7º período",
    group: "Grupo Ipê",
    contact: "UFMG",
    status: "Em campo",
    tone: "blue",
  },
  {
    name: "Camila Santos",
    initials: "CS",
    age: "Psicologia · 6º período",
    group: "Grupo Aurora",
    contact: "PUC Minas",
    status: "Em campo",
    tone: "blue",
  },
  {
    name: "Gabriel Souza",
    initials: "GS",
    age: "Enfermagem · 8º período",
    group: "Grupo Horizonte",
    contact: "UFMG",
    status: "Pendente",
    tone: "amber",
  },
];

const professionals = [
  {
    name: "Dra. Maria Clara",
    initials: "MC",
    age: "Fisioterapeuta",
    group: "Supervisora · 3 grupos",
    contact: "CREFITO 18293-F",
    status: "Disponível",
    tone: "green",
  },
  {
    name: "Dr. Rafael Costa",
    initials: "RC",
    age: "Geriatra",
    group: "Consultor clínico",
    contact: "CRM 58492-MG",
    status: "Disponível",
    tone: "green",
  },
  {
    name: "Juliana Moraes",
    initials: "JM",
    age: "Psicóloga",
    group: "Supervisora · 2 grupos",
    contact: "CRP 04/52810",
    status: "Em atendimento",
    tone: "blue",
  },
  {
    name: "Paulo Mendes",
    initials: "PM",
    age: "Educador físico",
    group: "Supervisor · 2 grupos",
    contact: "CREF 014529-G",
    status: "Ausente",
    tone: "gray",
  },
];

const groups = [
  {
    name: "Grupo Ipê",
    initials: "IP",
    age: "12 idosos · 8 estudantes",
    group: "Maria Clara",
    contact: "Centro · Belo Horizonte",
    status: "Ativo",
    tone: "green",
  },
  {
    name: "Grupo Aurora",
    initials: "AU",
    age: "10 idosos · 6 estudantes",
    group: "Juliana Moraes",
    contact: "Pampulha · Belo Horizonte",
    status: "Ativo",
    tone: "green",
  },
  {
    name: "Grupo Horizonte",
    initials: "HO",
    age: "8 idosos · 5 estudantes",
    group: "Paulo Mendes",
    contact: "Savassi · Belo Horizonte",
    status: "Atenção",
    tone: "amber",
  },
  {
    name: "Grupo Primavera",
    initials: "PR",
    age: "Formação em andamento",
    group: "A definir",
    contact: "Contagem · MG",
    status: "Planejamento",
    tone: "blue",
  },
];

const activities = [
  {
    name: "Visita de convivência",
    initials: "20",
    age: "Hoje · 14h30–15h30",
    group: "Helena Martins + Lucas Almeida",
    contact: "Residência · Grupo Ipê",
    status: "Confirmada",
    tone: "green",
  },
  {
    name: "Roda de memória e música",
    initials: "20",
    age: "Hoje · 16h00–17h00",
    group: "Grupo Aurora",
    contact: "Espaço Bem Viver",
    status: "Em andamento",
    tone: "blue",
  },
  {
    name: "Mobilidade e equilíbrio",
    initials: "21",
    age: "Amanhã · 09h00–10h00",
    group: "Grupo Horizonte",
    contact: "Centro Comunitário",
    status: "Pendente",
    tone: "amber",
  },
  {
    name: "Caminhada orientada",
    initials: "22",
    age: "Sábado · 08h30–09h30",
    group: "Grupo Ipê",
    contact: "Parque Municipal",
    status: "Confirmada",
    tone: "green",
  },
];

type Row = (typeof seniors)[number];

function PageHeader({
  eyebrow,
  title,
  text,
  action,
  onAction,
}: {
  eyebrow: string;
  title: string;
  text: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="admin-page-head">
      <div>
        <p>{eyebrow}</p>
        <h1>{title}</h1>
        <span>{text}</span>
      </div>
      {action && (
        <button className="admin-primary" onClick={onAction}>
          <Icon name="plus" size={17} />
          {action}
        </button>
      )}
    </div>
  );
}

function Dashboard({ go }: { go: (page: AdminPage) => void }) {
  const metrics = [
    {
      icon: "elder" as IconName,
      label: "Idosos ativos",
      value: "148",
      note: "+12 neste mês",
      color: "green",
    },
    {
      icon: "university" as IconName,
      label: "Estudantes em campo",
      value: "76",
      note: "5 universidades",
      color: "blue",
    },
    {
      icon: "professional" as IconName,
      label: "Profissionais",
      value: "24",
      note: "92% disponíveis",
      color: "sand",
    },
    {
      icon: "calendar" as IconName,
      label: "Atividades no mês",
      value: "326",
      note: "+18% vs. fevereiro",
      color: "purple",
    },
  ];
  return (
    <>
      <PageHeader
        eyebrow="TERÇA-FEIRA, 18 DE MARÇO"
        title="Bom dia, Renata."
        text="Acompanhe a operação da Rede de Longevidade Ativa em tempo real."
      />
      <div className="admin-metrics">
        {metrics.map((m) => (
          <article className="admin-card metric" key={m.label}>
            <div className={`metric-symbol ${m.color}`}>
              <Icon name={m.icon} />
            </div>
            <div>
              <span>{m.label}</span>
              <strong>{m.value}</strong>
              <small>
                <Icon name="trend" size={13} />
                {m.note}
              </small>
            </div>
          </article>
        ))}
      </div>
      <div className="admin-dashboard-grid">
        <section className="admin-card performance">
          <div className="section-title">
            <div>
              <span>ENGAJAMENTO</span>
              <h2>Atividades realizadas</h2>
            </div>
            <button>
              Últimos 6 meses <Icon name="chevron" size={14} />
            </button>
          </div>
          <div className="bar-chart" aria-label="Atividades realizadas nos últimos seis meses">
            {[
              { m: "Out", v: 48 },
              { m: "Nov", v: 61 },
              { m: "Dez", v: 54 },
              { m: "Jan", v: 70 },
              { m: "Fev", v: 78 },
              { m: "Mar", v: 91 },
            ].map((b) => (
              <div key={b.m}>
                <span>{b.v}%</span>
                <i>
                  <b style={{ height: `${b.v}%` }} />
                </i>
                <small>{b.m}</small>
              </div>
            ))}
          </div>
          <div className="chart-summary">
            <span>
              <b>286</b> concluídas
            </span>
            <span>
              <b>24</b> agendadas
            </span>
            <span>
              <b>16</b> reprogramadas
            </span>
          </div>
        </section>
        <section className="admin-card attention">
          <div className="section-title">
            <div>
              <span>PRECISAM DE ATENÇÃO</span>
              <h2>Pendências prioritárias</h2>
            </div>
            <em>6</em>
          </div>
          {[
            ["alert", "3 idosos sem contato há 48h", "Verificar protocolo de cuidado", "amber"],
            ["clock", "2 boletins aguardando revisão", "Enviados há mais de 24 horas", "blue"],
            ["professional", "1 grupo sem supervisor", "Grupo Primavera · Contagem", "rose"],
          ].map(([icon, title, text, tone]) => (
            <button
              className="attention-row"
              key={title}
              onClick={() =>
                go(icon === "professional" ? "grupos" : icon === "clock" ? "atividades" : "idosos")
              }
            >
              <span className={tone}>
                <Icon name={icon as IconName} size={18} />
              </span>
              <div>
                <strong>{title}</strong>
                <small>{text}</small>
              </div>
              <Icon name="chevron" size={16} />
            </button>
          ))}
          <button className="admin-link" onClick={() => go("atividades")}>
            Ver todas as pendências <Icon name="arrow" size={15} />
          </button>
        </section>
      </div>
      <div className="admin-dashboard-grid lower">
        <section className="admin-card schedule">
          <div className="section-title">
            <div>
              <span>AGENDA DE HOJE</span>
              <h2>Próximas atividades</h2>
            </div>
            <button onClick={() => go("atividades")}>Ver agenda</button>
          </div>
          {activities.slice(0, 3).map((a, i) => (
            <div className="schedule-row" key={a.name}>
              <time>{["14:30", "16:00", "17:30"][i]}</time>
              <i />
              <div>
                <strong>{a.name}</strong>
                <small>{a.group}</small>
              </div>
              <span className={`status ${a.tone}`}>{a.status}</span>
            </div>
          ))}
        </section>
        <section className="admin-card coverage">
          <div className="section-title">
            <div>
              <span>COBERTURA DA REDE</span>
              <h2>Distribuição dos grupos</h2>
            </div>
          </div>
          <div className="coverage-content">
            <div className="coverage-ring">
              <div>
                <strong>92%</strong>
                <span>capacidade</span>
              </div>
            </div>
            <div>
              {[
                ["Grupo Ipê", "12 / 14"],
                ["Grupo Aurora", "10 / 12"],
                ["Grupo Horizonte", "8 / 12"],
              ].map(([n, v]) => (
                <p key={n}>
                  <span>{n}</span>
                  <b>{v}</b>
                </p>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function ManagementPage({
  page,
  onAdd,
}: {
  page: Exclude<AdminPage, "dashboard">;
  onAdd: () => void;
}) {
  const config = {
    idosos: {
      eyebrow: "GESTÃO DE PARTICIPANTES",
      title: "Idosos",
      text: "Gerencie cadastros, responsáveis e o acompanhamento de cada participante.",
      action: "Cadastrar idoso",
      rows: seniors,
      columns: ["Participante", "Grupo", "Familiar responsável", "Situação"],
    },
    academico: {
      eyebrow: "REDE ACADÊMICA",
      title: "Universidades e estudantes",
      text: "Acompanhe instituições parceiras e estudantes vinculados ao programa.",
      action: "Novo cadastro",
      rows: academic,
      columns: ["Instituição ou estudante", "Vínculo", "Referência", "Situação"],
    },
    profissionais: {
      eyebrow: "EQUIPE DE CUIDADO",
      title: "Profissionais",
      text: "Organize especialistas, supervisores, registros e disponibilidade.",
      action: "Cadastrar profissional",
      rows: professionals,
      columns: ["Profissional", "Atuação", "Registro", "Disponibilidade"],
    },
    grupos: {
      eyebrow: "ORGANIZAÇÃO DA REDE",
      title: "Grupos",
      text: "Visualize equipes, capacidade e territórios atendidos.",
      action: "Criar grupo",
      rows: groups,
      columns: ["Grupo", "Supervisão", "Localização", "Situação"],
    },
    atividades: {
      eyebrow: "OPERAÇÃO EM CAMPO",
      title: "Controle de atividades",
      text: "Planeje visitas, acompanhe confirmações e valide os registros realizados.",
      action: "Agendar atividade",
      rows: activities,
      columns: ["Atividade", "Participantes", "Local", "Situação"],
    },
  }[page];
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Todos");
  const visible = useMemo(
    () =>
      config.rows.filter(
        (r) =>
          (r.name + r.age + r.group).toLowerCase().includes(query.toLowerCase()) &&
          (filter === "Todos" || r.status === filter),
      ),
    [config.rows, query, filter],
  );
  const filters = ["Todos", ...Array.from(new Set(config.rows.map((r) => r.status)))];
  return (
    <>
      <PageHeader
        eyebrow={config.eyebrow}
        title={config.title}
        text={config.text}
        action={config.action}
        onAction={onAdd}
      />
      <section className="admin-card management">
        <div className="table-tools">
          <label>
            <Icon name="search" size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome, grupo ou vínculo..."
            />
          </label>
          <div className="filter-tabs">
            {filters.map((f) => (
              <button className={filter === f ? "active" : ""} onClick={() => setFilter(f)} key={f}>
                {f}
              </button>
            ))}
          </div>
          <button className="tool-button">
            <Icon name="filter" size={16} />
            Filtros
          </button>
          <button className="tool-button export">
            <Icon name="download" size={16} />
            Exportar
          </button>
        </div>
        <div className="data-table">
          <div className="table-head">
            <span>{config.columns[0]}</span>
            <span>{config.columns[1]}</span>
            <span>{config.columns[2]}</span>
            <span>{config.columns[3]}</span>
            <span />
          </div>
          {visible.map((row: Row) => (
            <div className="table-row" key={row.name}>
              <div className="entity">
                <span className={page === "atividades" ? "date-avatar" : ""}>{row.initials}</span>
                <div>
                  <strong>{row.name}</strong>
                  <small>{row.age}</small>
                </div>
              </div>
              <span>{row.group}</span>
              <span className="secondary-cell">{row.contact}</span>
              <span>
                <i className={`status ${row.tone}`}>{row.status}</i>
              </span>
              <button aria-label={`Opções de ${row.name}`}>
                <Icon name="more" size={19} />
              </button>
            </div>
          ))}
          {visible.length === 0 && (
            <div className="empty-state">
              <Icon name="search" />
              <strong>Nenhum resultado encontrado</strong>
              <span>Tente ajustar sua busca ou os filtros selecionados.</span>
            </div>
          )}
        </div>
        <div className="table-footer">
          <span>
            Exibindo {visible.length} de {config.rows.length} registros
          </span>
          <div>
            <button disabled>Anterior</button>
            <b>1</b>
            <button>Próxima</button>
          </div>
        </div>
      </section>
    </>
  );
}

function AddModal({ page, onClose }: { page: AdminPage; onClose: () => void }) {
  const labels: Record<AdminPage, string> = {
    dashboard: "cadastro",
    idosos: "idoso",
    academico: "vínculo acadêmico",
    profissionais: "profissional",
    grupos: "grupo",
    atividades: "atividade",
  };
  const [saved, setSaved] = useState(false);
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="admin-modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <Icon name="close" />
        </button>
        {saved ? (
          <div className="modal-success">
            <span>
              <Icon name="check" size={28} />
            </span>
            <h2>Cadastro salvo</h2>
            <p>O novo registro foi incluído na fila de sincronização demonstrativa.</p>
            <button className="admin-primary" onClick={onClose}>
              Concluir
            </button>
          </div>
        ) : (
          <>
            <p className="modal-kicker">NOVO REGISTRO</p>
            <h2>Cadastrar {labels[page]}</h2>
            <p>
              Preencha as informações essenciais. Campos adicionais poderão ser editados depois.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSaved(true);
              }}
            >
              <label>
                Nome ou título
                <input required placeholder="Digite o nome completo" />
              </label>
              <div>
                <label>
                  Vínculo ou categoria
                  <select>
                    <option>Selecione uma opção</option>
                    <option>Participante ativo</option>
                    <option>Instituição parceira</option>
                    <option>Equipe de cuidado</option>
                  </select>
                </label>
                <label>
                  Grupo
                  <select>
                    <option>Grupo Ipê</option>
                    <option>Grupo Aurora</option>
                    <option>Grupo Horizonte</option>
                  </select>
                </label>
              </div>
              <label>
                Observações
                <textarea placeholder="Inclua informações relevantes para a equipe" rows={3} />
              </label>
              <footer>
                <button type="button" className="modal-cancel" onClick={onClose}>
                  Cancelar
                </button>
                <button type="submit" className="admin-primary">
                  Salvar cadastro
                </button>
              </footer>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function AdminApp({
  onOpenFamily,
  onOpenMonitor,
  onOpenSecurity,
}: {
  onOpenFamily: () => void;
  onOpenMonitor: () => void;
  onOpenSecurity: () => void;
}) {
  const [page, setPage] = useState<AdminPage>("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const go = (next: AdminPage) => {
    setPage(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${menuOpen ? "open" : ""}`}>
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
          <button className="admin-mobile-close" onClick={() => setMenuOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="admin-sidebar-label">PAINEL ADMINISTRATIVO</div>
        <nav>
          {nav.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "active" : ""}
              onClick={() => go(item.id)}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.id === "atividades" && <i>6</i>}
            </button>
          ))}
        </nav>
        <div className="operation-card">
          <span>OPERAÇÃO DA REDE</span>
          <strong>92% em dia</strong>
          <div>
            <i />
          </div>
          <p>310 de 336 atividades concluídas no mês.</p>
        </div>
        <div className="secure-note">
          <Icon name="check" size={14} /> Ambiente seguro · LGPD
        </div>
      </aside>
      {menuOpen && (
        <button
          className="admin-backdrop"
          aria-label="Fechar menu"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="admin-menu" onClick={() => setMenuOpen(true)}>
            <Icon name="menu" />
          </button>
          <div className="global-search">
            <Icon name="search" size={17} />
            <input placeholder="Buscar na plataforma..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="admin-actions">
            <button className="notification-button">
              <Icon name="bell" size={19} />
              <i>3</i>
            </button>
            <div className="admin-profile-wrap">
              <button className="admin-profile" onClick={() => setProfileOpen(!profileOpen)}>
                <span>RN</span>
                <div>
                  <strong>Renata Nogueira</strong>
                  <small>Administradora geral</small>
                </div>
                <Icon name="chevron" size={15} />
              </button>
              {profileOpen && (
                <div className="admin-profile-menu">
                  <strong>Renata Nogueira</strong>
                  <span>renata@redeativa.org.br</span>
                  <hr />
                  <button onClick={onOpenSecurity}>Visualizar painel de segurança</button>
                  <button onClick={onOpenMonitor}>Visualizar painel do monitor</button>
                  <button onClick={onOpenFamily}>Visualizar painel da família</button>
                  <button onClick={() => setProfileOpen(false)}>Configurações da conta</button>
                  <button onClick={() => setProfileOpen(false)}>Sair</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="admin-content">
          {page === "dashboard" ? (
            <Dashboard go={go} />
          ) : (
            <ManagementPage page={page} onAdd={() => setModalOpen(true)} />
          )}
        </main>
        <footer className="admin-footer">
          <span>Rede de Longevidade Ativa · Administração</span>
          <span>Suporte operacional: 0800 762 2025</span>
        </footer>
      </div>
      {modalOpen && <AddModal page={page} onClose={() => setModalOpen(false)} />}
    </div>
  );
}
