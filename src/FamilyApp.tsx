import { useState, type ReactNode } from "react";

type Page = "inicio" | "boletins" | "vitalidade" | "notificacoes" | "comunicacao";
type IconName =
  | "home"
  | "file"
  | "heart"
  | "bell"
  | "chat"
  | "calendar"
  | "activity"
  | "users"
  | "clock"
  | "check"
  | "chevron"
  | "play"
  | "pause"
  | "phone"
  | "alexa"
  | "alert"
  | "menu"
  | "close"
  | "arrow"
  | "volume";

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const paths: Record<IconName, ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    file: (
      <>
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M14 3v5h5M9 12h6M9 16h6" />
      </>
    ),
    heart: (
      <>
        <path d="M20.8 5.8a5.4 5.4 0 0 0-7.6 0L12 7l-1.2-1.2a5.4 5.4 0 1 0-7.6 7.6L12 22l8.8-8.6a5.4 5.4 0 0 0 0-7.6Z" />
        <path d="M7 12h3l1-2 2 5 1-3h3" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    chat: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.7 9.7 0 0 1-4-.9L3 21l1.7-4.5A8.5 8.5 0 1 1 21 11.5Z" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </>
    ),
    activity: (
      <>
        <path d="M3 12h4l2-7 4 14 2-7h6" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    play: <path d="m8 5 11 7-11 7Z" />,
    pause: (
      <>
        <path d="M9 5v14M15 5v14" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7 12.8 12.8 0 0 0 .7 2.8 2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4 12.8 12.8 0 0 0 2.8.7 2 2 0 0 1 1.7 2Z" />
    ),
    alexa: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M7 14c3-4 7-5 10-4M8 17c3-3 6-4 9-4" />
      </>
    ),
    alert: (
      <>
        <path d="M10.3 3.4 2.2 18a2 2 0 0 0 1.8 3h16a2 2 0 0 0 1.8-3L13.7 3.4a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    volume: (
      <>
        <path d="M11 5 6 9H2v6h4l5 4Z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a9 9 0 0 1 0 12" />
      </>
    ),
  };
  return (
    <svg
      className={className}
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

const nav: { id: Page; label: string; icon: IconName }[] = [
  { id: "inicio", label: "Visão geral", icon: "home" },
  { id: "boletins", label: "Boletins", icon: "file" },
  { id: "vitalidade", label: "Termômetro da Vitalidade", icon: "heart" },
  { id: "notificacoes", label: "Notificações", icon: "bell" },
  { id: "comunicacao", label: "Comunicação", icon: "chat" },
];

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>;
}

function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="page-header">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  );
}

function Donut({
  value,
  label,
  color = "#26705d",
}: {
  value: number;
  label: string;
  color?: string;
}) {
  return (
    <div className="donut-wrap">
      <div
        className="donut"
        style={{ background: `conic-gradient(${color} ${value * 3.6}deg, #e8eee9 0)` }}
      >
        <div>
          <strong>{value}%</strong>
          <span>{label}</span>
        </div>
      </div>
    </div>
  );
}

function TrendChart() {
  return (
    <div
      className="chart-wrap"
      aria-label="Gráfico de evolução da vitalidade entre outubro e março"
    >
      <div className="chart-y">
        <span>100</span>
        <span>75</span>
        <span>50</span>
        <span>25</span>
      </div>
      <svg viewBox="0 0 650 210" preserveAspectRatio="none" role="img">
        <defs>
          <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4b9277" stopOpacity=".25" />
            <stop offset="1" stopColor="#4b9277" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="grid-lines">
          <path d="M0 20H650M0 70H650M0 120H650M0 170H650" />
        </g>
        <path
          className="chart-area"
          d="M0 142 C42 138 75 125 108 130 S180 112 216 110 S286 100 325 94 S397 80 433 84 S505 58 541 65 S611 45 650 48 V200H0Z"
        />
        <path
          className="chart-line"
          d="M0 142 C42 138 75 125 108 130 S180 112 216 110 S286 100 325 94 S397 80 433 84 S505 58 541 65 S611 45 650 48"
        />
        {[
          ["0", "142"],
          ["108", "130"],
          ["216", "110"],
          ["325", "94"],
          ["433", "84"],
          ["541", "65"],
          ["650", "48"],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="5" />
        ))}
      </svg>
      <div className="chart-x">
        <span>Set</span>
        <span>Out</span>
        <span>Nov</span>
        <span>Dez</span>
        <span>Jan</span>
        <span>Fev</span>
        <span>Mar</span>
      </div>
    </div>
  );
}

function WeekBars() {
  const days = [
    { d: "SEG", h: 65 },
    { d: "TER", h: 92 },
    { d: "QUA", h: 72 },
    { d: "QUI", h: 88 },
    { d: "SEX", h: 54 },
    { d: "SÁB", h: 0 },
    { d: "DOM", h: 0 },
  ];
  return (
    <div className="week-bars">
      {days.map(({ d, h }) => (
        <div key={d} className="day-bar">
          <div className="bar-track">
            <div className="bar-fill" style={{ height: `${h}%` }} />
            {h > 0 && (
              <span className="bar-check">
                <Icon name="check" size={11} />
              </span>
            )}
          </div>
          <span>{d}</span>
        </div>
      ))}
    </div>
  );
}

function Dashboard({ go }: { go: (page: Page) => void }) {
  return (
    <>
      <div className="welcome-row">
        <PageHeader
          eyebrow="TERÇA-FEIRA, 18 DE MARÇO"
          title="Olá, Marina."
          text="Aqui está um resumo de como sua mãe está nesta semana."
        />
        <div className="person-chip">
          <div className="avatar">HM</div>
          <div>
            <span>Você acompanha</span>
            <strong>Helena Martins, 78</strong>
          </div>
          <Icon name="chevron" size={18} />
        </div>
      </div>
      <div className="status-banner">
        <div className="status-icon">
          <Icon name="heart" />
        </div>
        <div>
          <strong>Helena está bem e participativa</strong>
          <span>Todos os indicadores desta semana estão dentro do esperado.</span>
        </div>
        <span className="status-pill">Tudo certo</span>
      </div>
      <div className="summary-grid">
        <Card className="week-card">
          <div className="card-heading">
            <div>
              <span className="card-kicker">RESUMO DA SEMANA</span>
              <h2>Exercícios concluídos</h2>
            </div>
            <span className="soft-badge">5 de 5</span>
          </div>
          <WeekBars />
          <div className="week-foot">
            <Icon name="activity" size={18} />
            <span>
              Sequência de <strong>12 dias ativos</strong>
            </span>
          </div>
        </Card>
        <Card className="visit-card">
          <span className="card-kicker">ÚLTIMA VISITA</span>
          <div className="visit-meta">
            <span>14 MAR</span>
            <div>
              <strong>Sexta-feira, 15h30</strong>
              <small>com Lucas Almeida</small>
            </div>
          </div>
          <p>
            “Fizemos uma caminhada leve no jardim e conversamos sobre as flores que a dona Helena
            cultiva.”
          </p>
          <button className="text-button" onClick={() => go("boletins")}>
            Ver boletim completo <Icon name="arrow" size={16} />
          </button>
        </Card>
        <Card className="next-card">
          <span className="card-kicker">PRÓXIMA ATIVIDADE</span>
          <div className="next-time">
            <div className="calendar-box">
              <strong>20</strong>
              <span>MAR</span>
            </div>
            <div>
              <h2>Visita de convivência</h2>
              <p>Quinta-feira às 14h30</p>
            </div>
          </div>
          <div className="student-row">
            <div className="mini-avatar">LA</div>
            <div>
              <span>Estudante responsável</span>
              <strong>Lucas Almeida</strong>
            </div>
            <span className="confirmed">
              <Icon name="check" size={13} /> Confirmada
            </span>
          </div>
        </Card>
      </div>
      <div className="lower-grid">
        <Card>
          <div className="card-heading">
            <div>
              <span className="card-kicker">VITALIDADE</span>
              <h2>Indicadores de março</h2>
            </div>
            <button className="text-button" onClick={() => go("vitalidade")}>
              Ver detalhes <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="vitality-summary">
            <Donut value={84} label="Muito boa" />
            <div className="mini-metrics">
              <div>
                <span>
                  <Icon name="users" size={17} /> Participação social
                </span>
                <strong>88%</strong>
              </div>
              <div>
                <span>
                  <Icon name="activity" size={17} /> Frequência nos exercícios
                </span>
                <strong>82%</strong>
              </div>
              <div>
                <span>
                  <Icon name="calendar" size={17} /> Regularidade
                </span>
                <strong>81%</strong>
              </div>
            </div>
          </div>
        </Card>
        <Card className="notice-preview">
          <div className="card-heading">
            <div>
              <span className="card-kicker">ATUALIZAÇÕES</span>
              <h2>Comunicados recentes</h2>
            </div>
            <span className="count-badge">2 novos</span>
          </div>
          <div className="notice-item">
            <span className="notice-dot teal">
              <Icon name="check" size={15} />
            </span>
            <div>
              <strong>Visita realizada com sucesso</strong>
              <p>Lucas registrou o boletim da visita.</p>
              <small>Há 2 horas</small>
            </div>
          </div>
          <div className="notice-item">
            <span className="notice-dot sand">
              <Icon name="calendar" size={15} />
            </span>
            <div>
              <strong>Atividade confirmada</strong>
              <p>Visita agendada para quinta-feira.</p>
              <small>Ontem, 18h20</small>
            </div>
          </div>
          <button className="full-link" onClick={() => go("notificacoes")}>
            Ver todas as notificações
          </button>
        </Card>
      </div>
    </>
  );
}

const visits = [
  {
    date: "14",
    month: "MAR",
    title: "Caminhada e conversa no jardim",
    student: "Lucas Almeida",
    duration: "52 min",
    text: "Helena estava muito disposta. Caminhamos por 20 minutos e depois organizamos algumas mudas. Ela contou histórias sobre o antigo sítio da família.",
    supervisor: "Boa evolução na disposição e no humor. Manter caminhadas leves.",
    audio: true,
  },
  {
    date: "07",
    month: "MAR",
    title: "Exercícios de memória e música",
    student: "Camila Santos",
    duration: "48 min",
    text: "O encontro começou com exercícios de memória usando fotografias. Encerramos ouvindo músicas de que ela gosta.",
    supervisor: "Participou de todas as propostas com entusiasmo.",
    audio: true,
  },
  {
    date: "28",
    month: "FEV",
    title: "Alongamento e álbum de família",
    student: "Lucas Almeida",
    duration: "55 min",
    text: "Fizemos a sequência de alongamentos e conversamos sobre as fotos do álbum de família.",
    supervisor: "Sem intercorrências. Helena esteve comunicativa.",
    audio: false,
  },
];

function AudioMessage({ id }: { id: number }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="audio">
      <button
        aria-label={playing ? "Pausar áudio" : "Reproduzir áudio"}
        onClick={() => setPlaying(!playing)}
      >
        <Icon name={playing ? "pause" : "play"} size={16} />
      </button>
      <div className={`wave ${playing ? "playing" : ""}`}>
        {[8, 15, 11, 20, 13, 17, 9, 22, 16, 12, 19, 8, 14, 21, 11, 16, 8, 18, 13, 10, 17, 7].map(
          (h, i) => (
            <i key={i} style={{ height: h + id }} />
          ),
        )}
      </div>
      <span>{playing ? "0:12" : "0:28"}</span>
    </div>
  );
}

type BulletinFilter = "todas" | "mes" | "audio";

function Boletins() {
  const [filter, setFilter] = useState<BulletinFilter>("todas");
  const filteredVisits = visits.filter((visit) => {
    if (filter === "audio") return visit.audio;
    if (filter === "mes") return visit.month === "MAR";
    return true;
  });

  return (
    <>
      <PageHeader
        eyebrow="ACOMPANHAMENTO"
        title="Boletins das visitas"
        text="Acompanhe com clareza os encontros, atividades e observações da equipe."
      />
      <div className="filter-row">
        <button
          className={`filter ${filter === "todas" ? "active" : ""}`}
          onClick={() => setFilter("todas")}
        >
          Todas as visitas
        </button>
        <button
          className={`filter ${filter === "mes" ? "active" : ""}`}
          onClick={() => setFilter("mes")}
        >
          Este mês
        </button>
        <button
          className={`filter ${filter === "audio" ? "active" : ""}`}
          onClick={() => setFilter("audio")}
        >
          Com áudio
        </button>
        <span>
          {filteredVisits.length}{" "}
          {filteredVisits.length === 1 ? "visita exibida" : "visitas exibidas"}
        </span>
      </div>
      <div className="timeline">
        {filteredVisits.map((v, i) => (
          <article className="timeline-item" key={v.title}>
            <div className="timeline-marker">
              <span>
                <strong>{v.date}</strong>
                {v.month}
              </span>
            </div>
            <Card className="bulletin">
              <div className="bulletin-top">
                <div>
                  <span className="success-label">
                    <Icon name="check" size={12} /> Visita realizada
                  </span>
                  <h2>{v.title}</h2>
                  <p>
                    <Icon name="users" size={15} /> {v.student} <b>·</b>{" "}
                    <Icon name="clock" size={15} /> {v.duration}
                  </p>
                </div>
                <button className="icon-button">
                  <Icon name="chevron" size={18} />
                </button>
              </div>
              <div className="activity-summary">
                <span>RESUMO DA ATIVIDADE</span>
                <p>{v.text}</p>
              </div>
              {v.audio && (
                <div className="audio-row">
                  <div>
                    <Icon name="volume" size={18} />
                    <span>
                      <strong>Mensagem do estudante</strong>
                      <small>Áudio de {i === 0 ? "28" : "24"} segundos</small>
                    </span>
                  </div>
                  <AudioMessage id={i} />
                </div>
              )}
              <div className="supervisor-note">
                <div className="supervisor-avatar">MC</div>
                <div>
                  <span>OBSERVAÇÃO DA SUPERVISORA · MARIA CLARA</span>
                  <p>{v.supervisor}</p>
                </div>
              </div>
            </Card>
          </article>
        ))}
      </div>
    </>
  );
}

function Vitalidade() {
  const metrics = [
    {
      icon: "heart" as IconName,
      label: "Bem-estar geral",
      value: 86,
      note: "+4% desde fevereiro",
      color: "#26705d",
    },
    {
      icon: "users" as IconName,
      label: "Participação social",
      value: 88,
      note: "+6% desde fevereiro",
      color: "#3c7f91",
    },
    {
      icon: "activity" as IconName,
      label: "Frequência nos exercícios",
      value: 82,
      note: "Estável este mês",
      color: "#b17c3a",
    },
    {
      icon: "calendar" as IconName,
      label: "Regularidade",
      value: 81,
      note: "+3% desde fevereiro",
      color: "#766a9c",
    },
  ];
  return (
    <>
      <PageHeader
        eyebrow="MARÇO DE 2025"
        title="Termômetro da Vitalidade"
        text="Uma visão simples da evolução do bem-estar e da rotina de Helena."
      />
      <div className="vital-hero">
        <div className="thermometer">
          <div className="thermometer-fill" />
          <div className="thermometer-bulb">84</div>
        </div>
        <div>
          <span className="card-kicker">ÍNDICE DE VITALIDADE</span>
          <h2>Muito boa</h2>
          <p>Helena mantém uma rotina ativa e vem evoluindo de forma positiva nos últimos meses.</p>
          <span className="trend-up">↑ 5 pontos desde fevereiro</span>
        </div>
        <div className="scale">
          <span>Excelente</span>
          <span className="active">Muito boa</span>
          <span>Boa</span>
          <span>Atenção</span>
        </div>
      </div>
      <div className="metric-grid">
        {metrics.map((m) => (
          <Card className="metric-card" key={m.label}>
            <div
              className="metric-icon"
              style={{ color: m.color, backgroundColor: `${m.color}18` }}
            >
              <Icon name={m.icon} />
            </div>
            <span>{m.label}</span>
            <strong>
              {m.value}
              <small>%</small>
            </strong>
            <div className="progress">
              <i style={{ width: `${m.value}%`, background: m.color }} />
            </div>
            <small className={m.note.includes("+") ? "positive" : ""}>{m.note}</small>
          </Card>
        ))}
      </div>
      <Card className="trend-card">
        <div className="card-heading">
          <div>
            <span className="card-kicker">EVOLUÇÃO MENSAL</span>
            <h2>Vitalidade nos últimos 7 meses</h2>
          </div>
          <div className="legend">
            <i /> Índice geral
          </div>
        </div>
        <TrendChart />
        <div className="insight">
          <span>
            <Icon name="heart" size={18} />
          </span>
          <p>
            <strong>Uma evolução consistente.</strong> Desde setembro, o índice de vitalidade de
            Helena cresceu 18 pontos, com destaque para a participação social.
          </p>
        </div>
      </Card>
      <Card className="method-note">
        <Icon name="alert" size={19} />
        <div>
          <strong>Como estes indicadores são calculados?</strong>
          <p>
            Combinamos registros das visitas, frequência nas atividades e observações da equipe.
            Eles apoiam o acompanhamento, mas não substituem uma avaliação médica.
          </p>
        </div>
      </Card>
    </>
  );
}

const notifications = [
  {
    type: "success",
    icon: "check" as IconName,
    title: "Visita realizada com sucesso",
    text: "Lucas concluiu a visita e publicou um novo boletim.",
    time: "Hoje, 16h42",
    unread: true,
  },
  {
    type: "info",
    icon: "calendar" as IconName,
    title: "Próxima atividade confirmada",
    text: "A visita de quinta-feira, às 14h30, está confirmada.",
    time: "Ontem, 18h20",
    unread: true,
  },
  {
    type: "warning",
    icon: "alert" as IconName,
    title: "Ausência registrada",
    text: "Helena não participou do exercício de mobilidade de segunda-feira.",
    time: "17 de março, 10h15",
    unread: false,
  },
  {
    type: "warning",
    icon: "phone" as IconName,
    title: "Três tentativas sem resposta",
    text: "Em 3 de março, a equipe não conseguiu falar com Helena. Marina foi avisada e a situação foi verificada: estava tudo bem.",
    time: "3 de março, 14h20",
    unread: false,
  },
  {
    type: "success",
    icon: "check" as IconName,
    title: "Sequência de exercícios concluída",
    text: "Todos os exercícios previstos na semana passada foram realizados.",
    time: "14 de março, 17h30",
    unread: false,
  },
  {
    type: "info",
    icon: "chat" as IconName,
    title: "Novo comunicado da equipe",
    text: "A programação de atividades de março já está disponível.",
    time: "10 de março, 09h00",
    unread: false,
  },
];

function Notificacoes({ go }: { go: (page: Page) => void }) {
  const [onlyUnread, setOnlyUnread] = useState(false);
  return (
    <>
      <div className="title-action">
        <PageHeader
          eyebrow="CENTRAL DE AVISOS"
          title="Notificações"
          text="Informações importantes para você acompanhar com tranquilidade."
        />
        <button className="outline-button" onClick={() => setOnlyUnread(!onlyUnread)}>
          {onlyUnread ? "Mostrar todas" : "Ver somente novas"}
        </button>
      </div>
      <div className="attention-card">
        <div className="attention-icon">
          <Icon name="phone" />
        </div>
        <div>
          <span>PROTOCOLO DE CUIDADO</span>
          <h2>Alerta após tentativas sem resposta</h2>
          <p>
            Se Helena não responder a três contatos seguidos, você será avisada imediatamente e
            nossa equipe fará uma verificação.
          </p>
        </div>
        <span className="protocol-status">
          <i /> Ativo
        </span>
      </div>
      <Card className="notification-list">
        <div className="list-head">
          <h2>{onlyUnread ? "Novas notificações" : "Todas as notificações"}</h2>
          <span>{onlyUnread ? "2 novas" : "Últimos 30 dias"}</span>
        </div>
        {notifications
          .filter((n) => !onlyUnread || n.unread)
          .map((n) => (
            <div className={`notification ${n.unread ? "unread" : ""}`} key={n.title}>
              <div className={`notification-icon ${n.type}`}>
                <Icon name={n.icon} size={19} />
              </div>
              <div>
                <div className="notification-title">
                  <strong>{n.title}</strong>
                  {n.unread && <span>Nova</span>}
                </div>
                <p>{n.text}</p>
                <small>{n.time}</small>
              </div>
              <button className="icon-button" aria-label="Abrir notificação">
                <Icon name="chevron" size={18} />
              </button>
            </div>
          ))}
      </Card>
      <div className="help-strip">
        <Icon name="chat" />
        <div>
          <strong>Precisa falar com a equipe?</strong>
          <span>Estamos disponíveis de segunda a sexta, das 8h às 18h.</span>
        </div>
        <button className="primary-button" onClick={() => go("comunicacao")}>
          Entrar em contato
        </button>
      </div>
    </>
  );
}

function WhatsAppMock({ onOpenBulletin }: { onOpenBulletin: () => void }) {
  return (
    <div className="phone-mock">
      <div className="phone-top">
        <span className="wa-avatar">RA</span>
        <div>
          <strong>Rede Ativa</strong>
          <small>conta comercial</small>
        </div>
      </div>
      <div className="phone-chat">
        <span className="chat-date">HOJE</span>
        <div className="bubble">
          <p>Olá, Marina. A visita de Helena foi realizada com sucesso.</p>
          <small>16:42 ✓✓</small>
        </div>
        <div className="bubble">
          <p>Lucas deixou um novo boletim e uma mensagem de áudio para você.</p>
          <button onClick={onOpenBulletin}>Ver boletim</button>
          <small>16:42 ✓✓</small>
        </div>
      </div>
    </div>
  );
}

function Comunicacao({ go }: { go: (page: Page) => void }) {
  const [alexaPlaying, setAlexaPlaying] = useState(false);
  const history = [
    {
      icon: "phone" as IconName,
      channel: "WhatsApp",
      title: "Visita realizada",
      detail: "Enviado para Marina · final 8842",
      time: "Hoje, 16h42",
      status: "Entregue",
    },
    {
      icon: "alexa" as IconName,
      channel: "Alexa",
      title: "Lembrete de exercício",
      detail: "Reproduzido no dispositivo de Helena",
      time: "Hoje, 09h00",
      status: "Reproduzido",
    },
    {
      icon: "phone" as IconName,
      channel: "WhatsApp",
      title: "Lembrete de visita",
      detail: "Enviado para Marina · final 8842",
      time: "Ontem, 18h20",
      status: "Lido",
    },
    {
      icon: "alexa" as IconName,
      channel: "Alexa",
      title: "Lembrete de hidratação",
      detail: "Reproduzido no dispositivo de Helena",
      time: "Ontem, 15h00",
      status: "Reproduzido",
    },
  ];
  return (
    <>
      <PageHeader
        eyebrow="CANAIS CONECTADOS"
        title="Comunicação"
        text="Veja como Helena e a família recebem lembretes e atualizações."
      />
      <div className="communication-grid">
        <Card className="channel-card whatsapp-card">
          <div className="channel-heading">
            <div className="channel-logo wa">
              <Icon name="phone" />
            </div>
            <div>
              <span>PARA A FAMÍLIA</span>
              <h2>Notificações por WhatsApp</h2>
            </div>
            <span className="connected">
              <i /> Conectado
            </span>
          </div>
          <p>Você recebe atualizações importantes de forma simples, direto no celular.</p>
          <WhatsAppMock onOpenBulletin={() => go("boletins")} />
        </Card>
        <Card className="channel-card alexa-card">
          <div className="channel-heading">
            <div className="channel-logo alexa">
              <Icon name="alexa" />
            </div>
            <div>
              <span>PARA HELENA</span>
              <h2>Lembretes pela Alexa</h2>
            </div>
            <span className="connected">
              <i /> Ativa
            </span>
          </div>
          <p>Lembretes falados ajudam Helena a manter a rotina sem precisar usar aplicativos.</p>
          <div className="alexa-demo">
            <div className="alexa-orb">
              <span />
              <Icon name="alexa" size={46} />
            </div>
            <div className="alexa-quote">
              <span>EXEMPLO DE LEMBRETE</span>
              <p>
                “Dona Helena, bom dia. Está na hora dos seus exercícios de mobilidade. Vamos
                começar?”
              </p>
              <button onClick={() => setAlexaPlaying(!alexaPlaying)}>
                <Icon name={alexaPlaying ? "pause" : "play"} size={16} />{" "}
                {alexaPlaying ? "Pausar exemplo" : "Ouvir exemplo"}
              </button>
            </div>
          </div>
          <div className="next-reminder">
            <Icon name="clock" />
            <div>
              <span>PRÓXIMO LEMBRETE</span>
              <strong>Hoje, às 18h · Hidratação</strong>
            </div>
          </div>
        </Card>
      </div>
      <Card className="history-card">
        <div className="card-heading">
          <div>
            <span className="card-kicker">HISTÓRICO</span>
            <h2>Comunicados enviados</h2>
          </div>
          <button className="filter">Últimos 30 dias</button>
        </div>
        {history.map((h) => (
          <div className="history-row" key={h.title + h.time}>
            <div className={`history-icon ${h.channel === "WhatsApp" ? "wa" : "alexa"}`}>
              <Icon name={h.icon} size={18} />
            </div>
            <div>
              <span>{h.channel}</span>
              <strong>{h.title}</strong>
              <small>{h.detail}</small>
            </div>
            <time>{h.time}</time>
            <span className="delivery">
              <Icon name="check" size={13} /> {h.status}
            </span>
          </div>
        ))}
      </Card>
    </>
  );
}

export default function App({
  onOpenAdmin,
  onOpenMonitor,
  onOpenSecurity,
}: {
  onOpenAdmin?: () => void;
  onOpenMonitor?: () => void;
  onOpenSecurity?: () => void;
}) {
  const [page, setPage] = useState<Page>("inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const go = (next: Page) => {
    setPage(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const titles: Record<Page, string> = {
    inicio: "Visão geral",
    boletins: "Boletins",
    vitalidade: "Vitalidade",
    notificacoes: "Notificações",
    comunicacao: "Comunicação",
  };
  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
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
          <button className="mobile-close" onClick={() => setMenuOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="sidebar-label">PAINEL DA FAMÍLIA</div>
        <nav>
          {nav.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "active" : ""}
              onClick={() => go(item.id)}
            >
              <Icon name={item.icon} size={20} />
              <span>{item.label}</span>
              {item.id === "notificacoes" && <i className="nav-count">2</i>}
            </button>
          ))}
        </nav>
        <div className="sidebar-help">
          <div>
            <Icon name="chat" />
          </div>
          <strong>Precisa de ajuda?</strong>
          <p>Nossa equipe está pronta para conversar.</p>
          <button onClick={() => go("comunicacao")}>Falar com a equipe</button>
        </div>
        <div className="privacy">
          <Icon name="check" size={14} /> Dados protegidos e seguros
        </div>
      </aside>
      {menuOpen && (
        <button className="backdrop" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} />
      )}
      <div className="main-column">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(true)}>
            <Icon name="menu" />
          </button>
          <span className="mobile-title">{titles[page]}</span>
          <div className="top-actions">
            <button
              className="bell-button"
              onClick={() => go("notificacoes")}
              aria-label="Notificações"
            >
              <Icon name="bell" size={20} />
              <i>2</i>
            </button>
            <div className="profile-wrap">
              <button className="profile" onClick={() => setProfileOpen(!profileOpen)}>
                <div className="profile-avatar">MS</div>
                <div>
                  <strong>Marina Silva</strong>
                  <span>Familiar responsável</span>
                </div>
                <Icon name="chevron" size={16} />
              </button>
              {profileOpen && (
                <div className="profile-menu">
                  <strong>Marina Silva</strong>
                  <span>marina.silva@email.com</span>
                  <hr />
                  <button onClick={() => setProfileOpen(false)}>Meus dados</button>
                  <button onClick={() => setProfileOpen(false)}>Preferências</button>
                  {onOpenMonitor && (
                    <button onClick={onOpenMonitor}>Visualizar painel do monitor</button>
                  )}
                  {onOpenSecurity && (
                    <button onClick={onOpenSecurity}>Visualizar painel de segurança</button>
                  )}
                  {onOpenAdmin && (
                    <button onClick={onOpenAdmin}>Visualizar painel administrativo</button>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>
        <main>
          {page === "inicio" && <Dashboard go={go} />}
          {page === "boletins" && <Boletins />}
          {page === "vitalidade" && <Vitalidade />}
          {page === "notificacoes" && <Notificacoes go={go} />}
          {page === "comunicacao" && <Comunicacao go={go} />}
        </main>
        <footer>
          <span>Rede de Longevidade Ativa</span>
          <span>Central de apoio: 0800 762 2025</span>
        </footer>
      </div>
    </div>
  );
}
