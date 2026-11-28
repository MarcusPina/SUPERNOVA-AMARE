import { useEffect, useMemo, useState, type ReactNode } from "react";

type MonitorPage = "inicio" | "idosos" | "agenda" | "registro" | "atividades";
type IconName =
  | "home"
  | "elder"
  | "calendar"
  | "file"
  | "activity"
  | "bell"
  | "menu"
  | "close"
  | "chevron"
  | "clock"
  | "location"
  | "check"
  | "alert"
  | "arrow"
  | "shield"
  | "search"
  | "mic"
  | "upload"
  | "pause"
  | "play"
  | "users"
  | "heart"
  | "note"
  | "plus"
  | "lock"
  | "message";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    elder: (
      <>
        <circle cx="12" cy="7" r="3" />
        <path d="M8 21v-5a4 4 0 0 1 8 0v5M15 12l3 3M18 15v6M7 14l-2 3" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01" />
      </>
    ),
    file: (
      <>
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M14 3v5h5M9 12h6M9 16h6" />
      </>
    ),
    activity: <path d="M3 12h4l2-7 4 14 2-7h6" />,
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    alert: (
      <>
        <path d="M10.3 3.4 2.2 18a2 2 0 0 0 1.8 3h16a2 2 0 0 0 1.8-3L13.7 3.4a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    mic: (
      <>
        <rect x="9" y="3" width="6" height="12" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V4M7 9l5-5 5 5M5 20h14" />
      </>
    ),
    pause: <path d="M9 5v14M15 5v14" />,
    play: <path d="m8 5 11 7-11 7Z" />,
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9" />
      </>
    ),
    heart: (
      <>
        <path d="M20.8 5.8a5.4 5.4 0 0 0-7.6 0L12 7l-1.2-1.2a5.4 5.4 0 1 0-7.6 7.6L12 22l8.8-8.6a5.4 5.4 0 0 0 0-7.6Z" />
        <path d="M7 12h3l1-2 2 5 1-3h3" />
      </>
    ),
    note: (
      <>
        <path d="M5 4h14v16H5z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    message: (
      <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.7 9.7 0 0 1-4-.9L3 21l1.7-4.5A8.5 8.5 0 1 1 21 11.5Z" />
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

const nav: { id: MonitorPage; label: string; icon: IconName; count?: number }[] = [
  { id: "inicio", label: "Visão geral", icon: "home" },
  { id: "idosos", label: "Idosos acompanhados", icon: "elder" },
  { id: "agenda", label: "Minha agenda", icon: "calendar" },
  { id: "registro", label: "Registrar visita", icon: "file", count: 2 },
  { id: "atividades", label: "Atividades", icon: "activity" },
];

const seniors = [
  {
    id: 1,
    name: "Helena Martins",
    initials: "HM",
    age: 78,
    group: "Grupo Ipê",
    note: "Gosta de jardinagem, música e caminhadas leves.",
    mobility: "Caminha com apoio em trajetos longos",
    next: "Hoje, 14h30",
    color: "green",
  },
  {
    id: 2,
    name: "Lúcia Fernandes",
    initials: "LF",
    age: 74,
    group: "Grupo Ipê",
    note: "Prefere atividades de memória, leitura e conversa.",
    mobility: "Sem restrições registradas",
    next: "Quinta, 10h00",
    color: "blue",
  },
  {
    id: 3,
    name: "Antônio Ribeiro",
    initials: "AR",
    age: 82,
    group: "Grupo Aurora",
    note: "Aprecia música brasileira e jogos de palavras.",
    mobility: "Evitar exercícios em pé sem supervisão",
    next: "Sexta, 15h00",
    color: "sand",
  },
  {
    id: 4,
    name: "Conceição Lima",
    initials: "CL",
    age: 76,
    group: "Grupo Aurora",
    note: "Participativa em rodas de conversa e artesanato.",
    mobility: "Caminha sem apoio",
    next: "24 mar, 09h30",
    color: "purple",
  },
];

const visits = [
  {
    date: "14 MAR",
    senior: "Helena Martins",
    title: "Caminhada e conversa no jardim",
    status: "Boletim aprovado",
    activities: "Mobilidade, convivência",
    duration: "52 min",
  },
  {
    date: "12 MAR",
    senior: "Lúcia Fernandes",
    title: "Leitura e exercícios de memória",
    status: "Boletim aprovado",
    activities: "Cognição, convivência",
    duration: "48 min",
  },
  {
    date: "07 MAR",
    senior: "Antônio Ribeiro",
    title: "Música e mobilidade leve",
    status: "Revisado",
    activities: "Mobilidade, música",
    duration: "45 min",
  },
  {
    date: "28 FEV",
    senior: "Helena Martins",
    title: "Alongamento e álbum de família",
    status: "Revisado",
    activities: "Alongamento, memória",
    duration: "55 min",
  },
];

const weekEvents = [
  {
    day: 0,
    time: "09:00",
    end: "10:00",
    title: "Mobilidade em grupo",
    person: "Grupo Ipê",
    place: "Espaço Bem Viver",
    tone: "blue",
  },
  {
    day: 1,
    time: "14:30",
    end: "15:30",
    title: "Visita de convivência",
    person: "Helena Martins",
    place: "Ponto de encontro supervisionado",
    tone: "green",
  },
  {
    day: 2,
    time: "16:00",
    end: "17:00",
    title: "Roda de memória",
    person: "Grupo Aurora",
    place: "Centro Comunitário",
    tone: "sand",
  },
  {
    day: 3,
    time: "10:00",
    end: "11:00",
    title: "Visita individual",
    person: "Lúcia Fernandes",
    place: "Ponto de encontro supervisionado",
    tone: "green",
  },
  {
    day: 4,
    time: "15:00",
    end: "16:00",
    title: "Música e convivência",
    person: "Antônio Ribeiro",
    place: "Espaço Bem Viver",
    tone: "purple",
  },
];

function Header({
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
    <div className="monitor-page-head">
      <div>
        <p>{eyebrow}</p>
        <h1>{title}</h1>
        <span>{text}</span>
      </div>
      {action && (
        <button className="monitor-primary" onClick={onAction}>
          <Icon name="plus" size={17} />
          {action}
        </button>
      )}
    </div>
  );
}

function Dashboard({ go }: { go: (page: MonitorPage) => void }) {
  const stats = [
    ["elder", "Idosos acompanhados", "4", "2 grupos vinculados", "green"],
    ["calendar", "Visitas agendadas", "6", "3 nesta semana", "blue"],
    ["check", "Visitas realizadas", "18", "Neste semestre", "sand"],
    ["file", "Registros pendentes", "2", "Preencher até hoje", "rose"],
  ] as const;
  return (
    <>
      <Header
        eyebrow="TERÇA-FEIRA, 18 DE MARÇO"
        title="Olá, Lucas."
        text="Organize suas visitas e acompanhe as atividades da semana."
      />
      <div className="monitor-stats">
        {stats.map(([icon, label, value, note, tone]) => (
          <article className="monitor-card monitor-stat" key={label}>
            <span className={tone}>
              <Icon name={icon} />
            </span>
            <div>
              <small>{label}</small>
              <strong>{value}</strong>
              <p>{note}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="monitor-grid">
        <section className="monitor-card next-visit">
          <div className="monitor-section-title">
            <div>
              <span>PRÓXIMA VISITA</span>
              <h2>Hoje, às 14h30</h2>
            </div>
            <i className="monitor-badge green">Confirmada</i>
          </div>
          <div className="next-person">
            <span>HM</span>
            <div>
              <strong>Helena Martins, 78</strong>
              <small>Grupo Ipê · Visita de convivência</small>
            </div>
          </div>
          <div className="visit-information">
            <p>
              <Icon name="clock" size={17} />
              <span>
                <small>DURAÇÃO PREVISTA</small>
                <strong>60 minutos</strong>
              </span>
            </p>
            <p>
              <Icon name="location" size={17} />
              <span>
                <small>LOCAL</small>
                <strong>Ponto de encontro supervisionado</strong>
              </span>
            </p>
          </div>
          <div className="privacy-inline">
            <Icon name="shield" size={17} />
            <span>Os detalhes de acesso são fornecidos pela supervisora no momento da visita.</span>
          </div>
          <div className="next-actions">
            <button onClick={() => go("idosos")}>Ver orientações</button>
            <button className="monitor-primary" onClick={() => go("registro")}>
              Iniciar registro <Icon name="arrow" size={15} />
            </button>
          </div>
        </section>
        <section className="monitor-card week-progress">
          <div className="monitor-section-title">
            <div>
              <span>MINHA SEMANA</span>
              <h2>Progresso das atividades</h2>
            </div>
            <b>4 de 6</b>
          </div>
          <div className="progress-ring">
            <div>
              <strong>67%</strong>
              <small>concluído</small>
            </div>
          </div>
          <ul>
            <li>
              <i className="done">
                <Icon name="check" size={12} />
              </i>
              <span>3 visitas realizadas</span>
            </li>
            <li>
              <i className="done">
                <Icon name="check" size={12} />
              </i>
              <span>1 atividade em grupo</span>
            </li>
            <li>
              <i>
                <Icon name="clock" size={12} />
              </i>
              <span>2 visitas agendadas</span>
            </li>
          </ul>
        </section>
      </div>
      <div className="monitor-grid lower">
        <section className="monitor-card today-list">
          <div className="monitor-section-title">
            <div>
              <span>AGENDA</span>
              <h2>Próximas atividades</h2>
            </div>
            <button onClick={() => go("agenda")}>Ver semana</button>
          </div>
          {weekEvents.slice(1, 4).map((e) => (
            <button className="today-row" key={e.title} onClick={() => go("agenda")}>
              <time>{e.time}</time>
              <i className={e.tone} />
              <div>
                <strong>{e.title}</strong>
                <small>
                  {e.person} · {e.place}
                </small>
              </div>
              <Icon name="chevron" size={16} />
            </button>
          ))}
        </section>
        <section className="monitor-card pending-list">
          <div className="monitor-section-title">
            <div>
              <span>PENDÊNCIAS</span>
              <h2>Registros a concluir</h2>
            </div>
            <em>2</em>
          </div>
          <button onClick={() => go("registro")}>
            <span className="warning-icon">
              <Icon name="file" size={18} />
            </span>
            <div>
              <strong>Visita com Lúcia Fernandes</strong>
              <small>Realizada ontem, às 10h</small>
            </div>
            <Icon name="chevron" size={16} />
          </button>
          <button onClick={() => go("atividades")}>
            <span className="warning-icon">
              <Icon name="activity" size={18} />
            </span>
            <div>
              <strong>Presença no Grupo Ipê</strong>
              <small>Atividade de segunda-feira</small>
            </div>
            <Icon name="chevron" size={16} />
          </button>
          <div className="deadline">
            <Icon name="clock" size={15} /> Preencha os registros em até 24 horas.
          </div>
        </section>
      </div>
    </>
  );
}

function SeniorsPage({ go }: { go: (page: MonitorPage) => void }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<(typeof seniors)[number] | null>(null);
  const filtered = seniors.filter((s) =>
    (s.name + s.group).toLowerCase().includes(query.toLowerCase()),
  );
  if (selected)
    return (
      <SeniorDetail
        senior={selected}
        onBack={() => setSelected(null)}
        onRegister={() => go("registro")}
      />
    );
  return (
    <>
      <Header
        eyebrow="MEUS VÍNCULOS"
        title="Idosos acompanhados"
        text="Consulte orientações de convivência e o histórico das pessoas vinculadas a você."
      />
      <div className="data-protection">
        <Icon name="lock" size={19} />
        <div>
          <strong>Privacidade em primeiro lugar</strong>
          <p>
            Telefones, endereços particulares e dados sensíveis não são exibidos. Todo contato
            acontece presencialmente e com supervisão.
          </p>
        </div>
      </div>
      <label className="monitor-search">
        <Icon name="search" size={18} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar idoso ou grupo..."
        />
      </label>
      <div className="senior-grid">
        {filtered.map((s) => (
          <button className="monitor-card senior-card" key={s.id} onClick={() => setSelected(s)}>
            <div className="senior-top">
              <span className={s.color}>{s.initials}</span>
              <i className="monitor-badge green">Acompanhamento ativo</i>
            </div>
            <h2>{s.name}</h2>
            <p>
              {s.age} anos · {s.group}
            </p>
            <div className="senior-note">
              <Icon name="heart" size={16} />
              <span>{s.note}</span>
            </div>
            <footer>
              <span>
                <Icon name="calendar" size={15} /> Próxima: {s.next}
              </span>
              <Icon name="arrow" size={16} />
            </footer>
          </button>
        ))}
      </div>
    </>
  );
}

function SeniorDetail({
  senior,
  onBack,
  onRegister,
}: {
  senior: (typeof seniors)[number];
  onBack: () => void;
  onRegister: () => void;
}) {
  return (
    <>
      <button className="monitor-back" onClick={onBack}>
        <Icon name="arrow" size={16} /> Voltar para a lista
      </button>
      <section className="monitor-card senior-hero">
        <span className={senior.color}>{senior.initials}</span>
        <div>
          <p>{senior.group}</p>
          <h1>{senior.name}</h1>
          <small>{senior.age} anos · Acompanhamento ativo</small>
        </div>
        <button className="monitor-primary" onClick={onRegister}>
          <Icon name="file" size={16} />
          Registrar visita
        </button>
      </section>
      <div className="detail-grid">
        <section className="monitor-card orientation-card">
          <div className="monitor-section-title">
            <div>
              <span>ANTES DA VISITA</span>
              <h2>Orientações de convivência</h2>
            </div>
          </div>
          <div className="orientation-row">
            <Icon name="heart" />
            <div>
              <strong>Interesses e preferências</strong>
              <p>{senior.note}</p>
            </div>
          </div>
          <div className="orientation-row">
            <Icon name="activity" />
            <div>
              <strong>Mobilidade</strong>
              <p>{senior.mobility}. Respeite o ritmo e interrompa em caso de desconforto.</p>
            </div>
          </div>
          <div className="orientation-row">
            <Icon name="message" />
            <div>
              <strong>Abordagem sugerida</strong>
              <p>Converse de frente, com calma, e explique cada atividade antes de começar.</p>
            </div>
          </div>
        </section>
        <section className="monitor-card supervisor-card">
          <span>SUPERVISÃO</span>
          <div>
            <i>MC</i>
            <p>
              <strong>Dra. Maria Clara</strong>
              <small>Fisioterapeuta · Supervisora do Grupo Ipê</small>
            </p>
          </div>
          <button>Enviar situação relevante</button>
          <small>Use este canal apenas para assuntos relacionados à atividade.</small>
        </section>
      </div>
      <section className="monitor-card history-card monitor-history">
        <div className="monitor-section-title">
          <div>
            <span>HISTÓRICO</span>
            <h2>Visitas e atividades</h2>
          </div>
          <button>Últimos 90 dias</button>
        </div>
        {visits
          .filter((v) => v.senior === senior.name)
          .concat(visits.slice(1, 3))
          .slice(0, 3)
          .map((v) => (
            <div className="history-visit" key={v.date + v.title}>
              <time>{v.date}</time>
              <span>
                <Icon name="check" size={13} />
              </span>
              <div>
                <strong>{v.title}</strong>
                <small>
                  {v.activities} · {v.duration}
                </small>
              </div>
              <i className="monitor-badge green">{v.status}</i>
            </div>
          ))}
      </section>
    </>
  );
}

function AgendaPage({ go }: { go: (page: MonitorPage) => void }) {
  const [selected, setSelected] = useState(weekEvents[1]);
  const days = [
    ["SEG", "17"],
    ["TER", "18"],
    ["QUA", "19"],
    ["QUI", "20"],
    ["SEX", "21"],
  ];
  return (
    <>
      <Header
        eyebrow="17 A 21 DE MARÇO"
        title="Minha agenda"
        text="Visualize visitas e atividades da semana organizadas por dia e horário."
        action="Registrar visita"
        onAction={() => go("registro")}
      />
      <div className="calendar-nav">
        <button>
          <Icon name="chevron" size={16} /> Semana anterior
        </button>
        <strong>Março de 2025</strong>
        <button>
          Próxima semana <Icon name="chevron" size={16} />
        </button>
      </div>
      <div className="week-calendar">
        {days.map(([day, date], index) => (
          <div className={`calendar-day ${index === 1 ? "today" : ""}`} key={day}>
            <header>
              <span>{day}</span>
              <strong>{date}</strong>
              {index === 1 && <small>HOJE</small>}
            </header>
            <div>
              {weekEvents
                .filter((e) => e.day === index)
                .map((e) => (
                  <button
                    className={`calendar-event ${e.tone} ${selected === e ? "selected" : ""}`}
                    key={e.title}
                    onClick={() => setSelected(e)}
                  >
                    <time>
                      {e.time}–{e.end}
                    </time>
                    <strong>{e.title}</strong>
                    <small>{e.person}</small>
                    <span>
                      <Icon name="location" size={12} />
                      {e.place}
                    </span>
                  </button>
                ))}
              {!weekEvents.some((e) => e.day === index) && <p>Sem atividades</p>}
            </div>
          </div>
        ))}
      </div>
      <section className="monitor-card event-detail">
        <div>
          <span className={`event-symbol ${selected.tone}`}>
            <Icon name="calendar" />
          </span>
          <div>
            <p>DETALHES DA ATIVIDADE</p>
            <h2>{selected.title}</h2>
            <small>{selected.person}</small>
          </div>
        </div>
        <dl>
          <div>
            <dt>
              <Icon name="clock" size={16} />
              Horário
            </dt>
            <dd>
              {selected.time} às {selected.end}
            </dd>
          </div>
          <div>
            <dt>
              <Icon name="location" size={16} />
              Local
            </dt>
            <dd>{selected.place}</dd>
          </div>
          <div>
            <dt>
              <Icon name="shield" size={16} />
              Supervisão
            </dt>
            <dd>Maria Clara · confirmada</dd>
          </div>
        </dl>
        <button className="monitor-primary" onClick={() => go("registro")}>
          Abrir registro
        </button>
      </section>
    </>
  );
}

function VisitForm({ onSaved }: { onSaved: () => void }) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [audioReady, setAudioReady] = useState(false);
  const [activities, setActivities] = useState(["Caminhada leve"]);
  useEffect(() => {
    if (!recording) return;
    const timer = window.setInterval(
      () =>
        setSeconds((s) => {
          if (s >= 29) {
            setRecording(false);
            setAudioReady(true);
            return 30;
          }
          return s + 1;
        }),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [recording]);
  const toggleActivity = (item: string) =>
    setActivities((current) =>
      current.includes(item) ? current.filter((a) => a !== item) : [...current, item],
    );
  return (
    <form
      className="visit-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSaved();
      }}
    >
      <section className="monitor-card form-section">
        <div className="form-title">
          <span>1</span>
          <div>
            <h2>Informações da visita</h2>
            <p>Confirme a pessoa, a data e o período do encontro.</p>
          </div>
        </div>
        <div className="form-grid">
          <label>
            Idoso acompanhado
            <select required defaultValue="Helena Martins">
              <option>Helena Martins</option>
              <option>Lúcia Fernandes</option>
              <option>Antônio Ribeiro</option>
              <option>Conceição Lima</option>
            </select>
          </label>
          <label>
            Data da visita
            <input type="date" defaultValue="2025-03-18" required />
          </label>
          <label>
            Horário de início
            <input type="time" defaultValue="14:30" required />
          </label>
          <label>
            Duração
            <input type="text" defaultValue="52 minutos" required />
          </label>
        </div>
      </section>
      <section className="monitor-card form-section">
        <div className="form-title">
          <span>2</span>
          <div>
            <h2>Atividades realizadas</h2>
            <p>Selecione tudo o que fez parte do encontro.</p>
          </div>
        </div>
        <div className="activity-options">
          {[
            "Caminhada leve",
            "Exercícios de mobilidade",
            "Conversa e convivência",
            "Memória e cognição",
            "Música",
            "Leitura",
            "Artesanato",
            "Outro",
          ].map((a) => (
            <button
              type="button"
              className={activities.includes(a) ? "selected" : ""}
              onClick={() => toggleActivity(a)}
              key={a}
            >
              <i>{activities.includes(a) && <Icon name="check" size={12} />}</i>
              {a}
            </button>
          ))}
        </div>
      </section>
      <section className="monitor-card form-section">
        <div className="form-title">
          <span>3</span>
          <div>
            <h2>Relato e observações</h2>
            <p>Registre de forma objetiva como foi a experiência.</p>
          </div>
        </div>
        <label>
          Relato breve da visita <span>OBRIGATÓRIO</span>
          <textarea
            required
            rows={4}
            defaultValue="Helena estava disposta e participativa. Caminhamos pelo jardim e conversamos sobre as plantas que ela cultiva."
          />
          <small>Este texto poderá compor o boletim enviado à família após revisão.</small>
        </label>
        <label>
          Observações importantes para a supervisão
          <textarea
            rows={3}
            placeholder="Ex.: mudança de humor, dificuldade em uma atividade ou situação que precise de acompanhamento."
          />
          <small>Estas observações são privadas e não aparecem no boletim familiar.</small>
        </label>
      </section>
      <section className="monitor-card form-section audio-section">
        <div className="form-title">
          <span>4</span>
          <div>
            <h2>Mensagem de áudio para a família</h2>
            <p>
              Grave uma mensagem acolhedora de até 30 segundos. A supervisão revisará antes do
              envio.
            </p>
          </div>
          <i>OPCIONAL</i>
        </div>
        <div
          className={`audio-recorder ${recording ? "recording" : ""} ${audioReady ? "ready" : ""}`}
        >
          <button
            type="button"
            onClick={() => {
              if (audioReady) {
                setAudioReady(false);
                setSeconds(0);
              } else {
                setRecording(!recording);
                if (!recording && seconds === 0) setSeconds(0);
                if (recording) setAudioReady(true);
              }
            }}
          >
            <Icon name={recording ? "pause" : audioReady ? "play" : "mic"} />
          </button>
          <div>
            <strong>
              {recording
                ? "Gravando mensagem..."
                : audioReady
                  ? "Áudio pronto para envio"
                  : "Toque para começar a gravar"}
            </strong>
            <span>
              {String(Math.floor(seconds / 60)).padStart(2, "0")}:
              {String(seconds % 60).padStart(2, "0")} / 00:30
            </span>
            <div className="audio-track">
              <i style={{ width: `${Math.max(2, (seconds / 30) * 100)}%` }} />
            </div>
          </div>
          {audioReady && (
            <button
              type="button"
              onClick={() => {
                setAudioReady(false);
                setSeconds(0);
              }}
            >
              Refazer
            </button>
          )}
        </div>
        <label className="upload-audio">
          <Icon name="upload" size={17} />
          <span>
            <strong>Ou envie um arquivo de áudio</strong>
            <small>MP3, M4A ou WAV · máximo de 30 segundos</small>
          </span>
          <input type="file" accept="audio/*" />
        </label>
      </section>
      <div className="form-privacy">
        <Icon name="shield" />
        <p>
          <strong>Revise antes de enviar.</strong>
          <span>
            Não inclua diagnósticos, informações sensíveis ou comentários que não devam ser
            compartilhados com a família.
          </span>
        </p>
      </div>
      <div className="form-actions">
        <button type="button">Salvar rascunho</button>
        <button className="monitor-primary" type="submit">
          <Icon name="check" size={16} />
          Enviar para revisão
        </button>
      </div>
    </form>
  );
}

function RegisterPage() {
  const [saved, setSaved] = useState(false);
  return (
    <>
      <Header
        eyebrow="BOLETIM DE VISITA"
        title="Registrar visita"
        text="Compartilhe o que foi realizado e ajude a equipe a acompanhar cada encontro."
      />
      {saved ? (
        <section className="monitor-card register-success">
          <span>
            <Icon name="check" size={30} />
          </span>
          <h2>Registro enviado para revisão</h2>
          <p>
            A supervisora receberá seu relato e o áudio. Você será avisado quando o boletim for
            aprovado.
          </p>
          <div>
            <button onClick={() => setSaved(false)}>Registrar outra visita</button>
            <button className="monitor-primary">Ver meus registros</button>
          </div>
        </section>
      ) : (
        <VisitForm onSaved={() => setSaved(true)} />
      )}
    </>
  );
}

function ActivitiesPage() {
  const [attendance, setAttendance] = useState<Record<string, boolean>>({
    Helena: true,
    Lúcia: true,
    Antônio: false,
  });
  const [messageOpen, setMessageOpen] = useState(false);
  return (
    <>
      <Header
        eyebrow="ACOMPANHAMENTO SEMANAL"
        title="Atividades"
        text="Registre a participação nos exercícios e comunique situações relevantes à supervisão."
        action="Comunicar situação"
        onAction={() => setMessageOpen(true)}
      />
      <div className="activity-summary-cards">
        <article className="monitor-card">
          <span>
            <Icon name="users" />
          </span>
          <div>
            <strong>4</strong>
            <small>Participantes vinculados</small>
          </div>
        </article>
        <article className="monitor-card">
          <span>
            <Icon name="activity" />
          </span>
          <div>
            <strong>8</strong>
            <small>Atividades na semana</small>
          </div>
        </article>
        <article className="monitor-card">
          <span>
            <Icon name="check" />
          </span>
          <div>
            <strong>87%</strong>
            <small>Presença registrada</small>
          </div>
        </article>
      </div>
      <section className="monitor-card attendance-card">
        <div className="monitor-section-title">
          <div>
            <span>HOJE · GRUPO IPÊ</span>
            <h2>Mobilidade e equilíbrio</h2>
          </div>
          <i className="monitor-badge blue">09h00–10h00</i>
        </div>
        <p className="activity-meta">
          <Icon name="location" size={15} /> Espaço Bem Viver <b>·</b> Supervisão: Maria Clara
        </p>
        <div className="attendance-head">
          <span>Participante</span>
          <span>Participação</span>
          <span>Observação rápida</span>
        </div>
        {["Helena", "Lúcia", "Antônio"].map((name, i) => (
          <div className="attendance-row" key={name}>
            <div>
              <i>{["HM", "LF", "AR"][i]}</i>
              <span>
                <strong>
                  {name} {["Martins", "Fernandes", "Ribeiro"][i]}
                </strong>
                <small>
                  {[78, 74, 82][i]} anos · {i === 2 ? "Grupo Aurora" : "Grupo Ipê"}
                </small>
              </span>
            </div>
            <button
              className={attendance[name] ? "present" : ""}
              onClick={() => setAttendance((a) => ({ ...a, [name]: !a[name] }))}
            >
              <i>{attendance[name] && <Icon name="check" size={12} />}</i>
              {attendance[name] ? "Presente" : "Marcar presença"}
            </button>
            <input placeholder="Adicionar observação..." />
          </div>
        ))}
        <footer>
          <span>3 participantes nesta atividade</span>
          <button className="monitor-primary">
            <Icon name="check" size={15} />
            Salvar presenças
          </button>
        </footer>
      </section>
      <section className="monitor-card exercise-history">
        <div className="monitor-section-title">
          <div>
            <span>HISTÓRICO RECENTE</span>
            <h2>Participação nos exercícios</h2>
          </div>
          <button>Últimos 30 dias</button>
        </div>
        {[
          ["17 MAR", "Caminhada orientada", "Grupo Ipê", "4 de 4 presentes", "Concluída"],
          ["14 MAR", "Memória e música", "Grupo Aurora", "3 de 4 presentes", "Concluída"],
          ["12 MAR", "Alongamento e mobilidade", "Grupo Ipê", "4 de 4 presentes", "Concluída"],
        ].map((a) => (
          <div className="exercise-row" key={a[0]}>
            <time>{a[0]}</time>
            <span>
              <strong>{a[1]}</strong>
              <small>{a[2]}</small>
            </span>
            <p>
              <Icon name="users" size={14} />
              {a[3]}
            </p>
            <i className="monitor-badge green">{a[4]}</i>
          </div>
        ))}
      </section>
      {messageOpen && (
        <div className="monitor-modal-backdrop" onMouseDown={() => setMessageOpen(false)}>
          <form
            className="monitor-modal"
            onMouseDown={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              setMessageOpen(false);
            }}
          >
            <button type="button" onClick={() => setMessageOpen(false)}>
              <Icon name="close" />
            </button>
            <p>COMUNICAÇÃO SEGURA</p>
            <h2>Informar situação à supervisão</h2>
            <span>
              Use este canal para relatar mudanças, dificuldades ou algo que precise de
              acompanhamento.
            </span>
            <label>
              Participante
              <select>
                <option>Helena Martins</option>
                <option>Lúcia Fernandes</option>
                <option>Antônio Ribeiro</option>
              </select>
            </label>
            <label>
              Tipo de situação
              <select>
                <option>Dificuldade durante atividade</option>
                <option>Mudança de comportamento</option>
                <option>Ausência ou recusa</option>
                <option>Outro</option>
              </select>
            </label>
            <label>
              Relato
              <textarea
                required
                rows={4}
                placeholder="Descreva de forma objetiva o que aconteceu..."
              />
            </label>
            <div>
              <button type="button" onClick={() => setMessageOpen(false)}>
                Cancelar
              </button>
              <button className="monitor-primary">Enviar à supervisão</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

export default function MonitorApp({
  onOpenAdmin,
  onOpenFamily,
  onOpenSecurity,
}: {
  onOpenAdmin: () => void;
  onOpenFamily: () => void;
  onOpenSecurity: () => void;
}) {
  const [page, setPage] = useState<MonitorPage>("inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const titles: Record<MonitorPage, string> = {
    inicio: "Visão geral",
    idosos: "Idosos acompanhados",
    agenda: "Minha agenda",
    registro: "Registrar visita",
    atividades: "Atividades",
  };
  const go = (next: MonitorPage) => {
    setPage(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="monitor-shell">
      <aside className={`monitor-sidebar ${menuOpen ? "open" : ""}`}>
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
          <button className="monitor-mobile-close" onClick={() => setMenuOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="monitor-sidebar-label">PAINEL DO MONITOR</div>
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
        <div className="supervisor-help">
          <span>MINHA SUPERVISORA</span>
          <div>
            <i>MC</i>
            <p>
              <strong>Maria Clara</strong>
              <small>Disponível até 18h</small>
            </p>
          </div>
          <button onClick={() => go("atividades")}>
            <Icon name="message" size={15} />
            Comunicar situação
          </button>
        </div>
        <div className="monitor-secure">
          <Icon name="shield" size={14} /> Dados protegidos · LGPD
        </div>
      </aside>
      {menuOpen && (
        <button
          className="monitor-backdrop"
          aria-label="Fechar menu"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div className="monitor-main">
        <header className="monitor-topbar">
          <button className="monitor-menu" onClick={() => setMenuOpen(true)}>
            <Icon name="menu" />
          </button>
          <span className="monitor-mobile-title">{titles[page]}</span>
          <div className="monitor-actions">
            <button className="monitor-notification">
              <Icon name="bell" size={19} />
              <i>2</i>
            </button>
            <div className="monitor-profile-wrap">
              <button className="monitor-profile" onClick={() => setProfileOpen(!profileOpen)}>
                <span>LA</span>
                <div>
                  <strong>Lucas Almeida</strong>
                  <small>Monitor · Fisioterapia</small>
                </div>
                <Icon name="chevron" size={15} />
              </button>
              {profileOpen && (
                <div className="monitor-profile-menu">
                  <strong>Lucas Almeida</strong>
                  <span>UFMG · 7º período</span>
                  <hr />
                  <button onClick={onOpenSecurity}>Visualizar painel de segurança</button>
                  <button onClick={onOpenAdmin}>Visualizar painel administrativo</button>
                  <button onClick={onOpenFamily}>Visualizar painel da família</button>
                  <button onClick={() => setProfileOpen(false)}>Minha conta</button>
                  <button onClick={() => setProfileOpen(false)}>Sair</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="monitor-content">
          {page === "inicio" && <Dashboard go={go} />}
          {page === "idosos" && <SeniorsPage go={go} />}
          {page === "agenda" && <AgendaPage go={go} />}
          {page === "registro" && <RegisterPage />}
          {page === "atividades" && <ActivitiesPage />}
        </main>
        <footer className="monitor-footer">
          <span>Rede de Longevidade Ativa · Painel do Monitor</span>
          <span>Suporte acadêmico: segunda a sexta, das 8h às 18h</span>
        </footer>
      </div>
    </div>
  );
}
