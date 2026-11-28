import { useEffect, useMemo, useState, type ReactNode } from "react";

type Page = "inicio" | "agenda" | "acompanhamento" | "estagio" | "academico";
type IconName =
  | "home" | "calendar" | "users" | "file" | "book" | "bell" | "menu" | "close"
  | "clock" | "pin" | "check" | "arrow" | "shield" | "mic" | "pause" | "play"
  | "plus" | "graduation" | "briefcase" | "download" | "message" | "trend";

const iconPaths: Record<IconName, ReactNode> = {
  home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
  file: <><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h6M9 16h6"/></>,
  book: <><path d="M4 5a3 3 0 0 1 3-2h5v17H7a3 3 0 0 0-3 2zM20 5a3 3 0 0 0-3-2h-5v17h5a3 3 0 0 1 3 2z"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6"/>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
  mic: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></>,
  pause: <path d="M9 5v14M15 5v14"/>,
  play: <path d="m8 5 11 7-11 7Z"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  graduation: <><path d="m2 10 10-5 10 5-10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 12h18"/></>,
  download: <><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/></>,
  message: <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.7 9.7 0 0 1-4-.9L3 21l1.7-4.5A8.5 8.5 0 1 1 21 11.5Z"/>,
  trend: <path d="m3 17 6-6 4 4 8-9M16 6h5v5"/>,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}

const seniors = [
  { name: "Helena Martins", initials: "HM", age: 78, group: "Grupo Ipê", next: "Hoje, 14h30", note: "Gosta de jardinagem, música e caminhadas leves.", visits: 8, tone: "green" },
  { name: "Lúcia Fernandes", initials: "LF", age: 74, group: "Grupo Ipê", next: "Quinta, 10h00", note: "Prefere atividades de memória, leitura e conversa.", visits: 6, tone: "blue" },
  { name: "Antônio Ribeiro", initials: "AR", age: 82, group: "Grupo Aurora", next: "Sexta, 15h00", note: "Aprecia música brasileira e jogos de palavras.", visits: 4, tone: "sand" },
];

const events = [
  { day: 0, time: "09:00", end: "10:00", title: "Mobilidade em grupo", person: "Grupo Ipê", place: "Espaço Bem Viver", tone: "blue" },
  { day: 1, time: "14:30", end: "15:30", title: "Visita de convivência", person: "Helena Martins", place: "Ponto de encontro supervisionado", tone: "green" },
  { day: 2, time: "16:00", end: "17:00", title: "Roda de memória", person: "Grupo Aurora", place: "Centro Comunitário", tone: "sand" },
  { day: 3, time: "10:00", end: "11:00", title: "Visita individual", person: "Lúcia Fernandes", place: "Ponto de encontro supervisionado", tone: "green" },
  { day: 4, time: "15:00", end: "16:00", title: "Música e convivência", person: "Antônio Ribeiro", place: "Espaço Bem Viver", tone: "purple" },
];

const records = [
  ["14 MAR 2025", "Caminhada e conversa no jardim", "Helena Martins", "14h30–15h22", "0h52", "Validado"],
  ["12 MAR 2025", "Leitura e exercícios de memória", "Lúcia Fernandes", "10h00–10h48", "0h48", "Validado"],
  ["07 MAR 2025", "Música e mobilidade leve", "Antônio Ribeiro", "15h00–15h45", "0h45", "Em análise"],
  ["28 FEV 2025", "Alongamento e álbum de família", "Helena Martins", "09h30–10h25", "0h55", "Ajuste solicitado"],
];

function Header({ eyebrow, title, text, action, onAction }: { eyebrow: string; title: string; text: string; action?: string; onAction?: () => void }) {
  return <div className="page-head"><div><p>{eyebrow}</p><h1>{title}</h1><span>{text}</span></div>{action && <button className="primary" onClick={onAction}><Icon name="plus" size={16}/>{action}</button>}</div>;
}

function Dashboard({ go }: { go: (p: Page) => void }) {
  const stats = [
    ["clock", "Horas realizadas", "86h", "de 120 horas obrigatórias", "green"],
    ["briefcase", "Horas pendentes", "34h", "28% da carga horária", "sand"],
    ["check", "Visitas realizadas", "18", "neste semestre", "blue"],
    ["calendar", "Próximas atividades", "6", "3 nesta semana", "rose"],
  ] as const;
  return <>
    <Header eyebrow="TERÇA-FEIRA, 18 DE MARÇO" title="Olá, Lucas." text="Organize suas visitas e acompanhe seu desenvolvimento no projeto."/>
    <section className="alert-strip"><span><Icon name="graduation"/></span><div><strong>Seu estágio está em dia</strong><small>Você completou 72% da carga horária obrigatória e não possui registros em atraso.</small></div><i>Bom progresso</i></section>
    <div className="stats">{stats.map(([icon,label,value,note,tone])=><article className="card stat" key={label}><span className={tone}><Icon name={icon}/></span><div><small>{label}</small><strong>{value}</strong><p>{note}</p></div></article>)}</div>
    <div className="dashboard-grid">
      <section className="card progress-card">
        <div className="section-title"><div><span>CARGA HORÁRIA</span><h2>Progresso do estágio</h2></div><b>72%</b></div>
        <div className="progress-body">
          <div className="donut"><div><strong>86h</strong><small>de 120h</small></div></div>
          <div className="progress-info"><div><span>Realizadas</span><strong>86 horas</strong></div><div><span>Pendentes</span><strong>34 horas</strong></div><div><span>Previsão de conclusão</span><strong>30 de maio</strong></div></div>
        </div>
        <div className="progress-line"><i/><span>Mais 6 horas previstas nesta semana</span></div>
      </section>
      <section className="card next-card">
        <div className="section-title"><div><span>PRÓXIMA VISITA</span><h2>Hoje, às 14h30</h2></div><i className="badge green">Confirmada</i></div>
        <div className="person"><span>HM</span><div><strong>Helena Martins, 78</strong><small>Visita de convivência · 60 min</small></div></div>
        <p><Icon name="pin" size={16}/> Ponto de encontro supervisionado</p>
        <footer><button onClick={()=>go("agenda")}>Ver agenda</button><button className="primary" onClick={()=>go("estagio")}>Registrar atividade <Icon name="arrow" size={14}/></button></footer>
      </section>
    </div>
    <div className="dashboard-grid lower">
      <section className="card upcoming"><div className="section-title"><div><span>AGENDA</span><h2>Próximas atividades</h2></div><button onClick={()=>go("agenda")}>Ver semana</button></div>{events.slice(1,4).map(e=><button className="activity-row" key={e.title} onClick={()=>go("agenda")}><time>{e.time}</time><i className={e.tone}/><div><strong>{e.title}</strong><small>{e.person} · {e.place}</small></div><Icon name="arrow" size={15}/></button>)}</section>
      <section className="card validation"><div className="section-title"><div><span>REGISTROS</span><h2>Validação do supervisor</h2></div><i className="badge sand">1 pendente</i></div>{records.slice(0,3).map(r=><div className="mini-record" key={r[0]}><span className={r[5]==="Validado"?"ok":"wait"}><Icon name={r[5]==="Validado"?"check":"clock"} size={14}/></span><div><strong>{r[1]}</strong><small>{r[0]} · {r[4]}</small></div></div>)}<button className="full-link" onClick={()=>go("estagio")}>Ver todos os registros</button></section>
    </div>
  </>;
}

function Agenda() {
  const [selected, setSelected] = useState(events[1]);
  const days = [["SEG","17"],["TER","18"],["QUA","19"],["QUI","20"],["SEX","21"]];
  return <>
    <Header eyebrow="17 A 21 DE MARÇO" title="Minha agenda" text="Visualize visitas presenciais e atividades supervisionadas da semana."/>
    <div className="notice"><Icon name="bell"/><div><strong>Lembrete de compromisso</strong><span>Sua visita com Helena começa hoje em 2 horas. Encontre a supervisora na recepção.</span></div><button>Marcar como lido</button></div>
    <div className="calendar-nav"><button>‹ Semana anterior</button><strong>Março de 2025</strong><button>Próxima semana ›</button></div>
    <div className="week-calendar">{days.map(([d,n],i)=><div className={`day ${i===1?"today":""}`} key={d}><header><span>{d}</span><strong>{n}</strong>{i===1&&<small>HOJE</small>}</header><div>{events.filter(e=>e.day===i).map(e=><button key={e.title} className={`event ${e.tone} ${selected===e?"selected":""}`} onClick={()=>setSelected(e)}><time>{e.time}–{e.end}</time><strong>{e.title}</strong><small>{e.person}</small><span><Icon name="pin" size={12}/>{e.place}</span></button>)}</div></div>)}</div>
    <section className="card event-detail"><span className={`event-icon ${selected.tone}`}><Icon name="calendar"/></span><div><p>DETALHES DA ATIVIDADE</p><h2>{selected.title}</h2><small>{selected.person}</small></div><dl><div><dt><Icon name="clock" size={15}/> Horário</dt><dd>{selected.time} às {selected.end}</dd></div><div><dt><Icon name="pin" size={15}/> Local</dt><dd>{selected.place}</dd></div><div><dt><Icon name="shield" size={15}/> Supervisão</dt><dd>Maria Clara · confirmada</dd></div></dl></section>
  </>;
}

function AudioRecorder() {
  const [recording,setRecording]=useState(false); const [seconds,setSeconds]=useState(0); const [ready,setReady]=useState(false);
  useEffect(()=>{if(!recording)return;const t=window.setInterval(()=>setSeconds(s=>{if(s>=29){setRecording(false);setReady(true);return 30}return s+1}),1000);return()=>clearInterval(t)},[recording]);
  return <div className={`recorder ${recording?"recording":""}`}><button type="button" onClick={()=>{if(ready){setReady(false);setSeconds(0)}else if(recording){setRecording(false);setReady(true)}else setRecording(true)}}><Icon name={recording?"pause":ready?"play":"mic"}/></button><div><strong>{recording?"Gravando mensagem...":ready?"Áudio pronto para o boletim":"Gravar áudio para o boletim familiar"}</strong><span>00:{String(seconds).padStart(2,"0")} / 00:30</span><div><i style={{width:`${Math.max(2,(seconds/30)*100)}%`}}/></div></div>{ready&&<button type="button" onClick={()=>{setReady(false);setSeconds(0)}}>Refazer</button>}</div>;
}

function FollowUp() {
  const [selected,setSelected]=useState(seniors[0]); const [saved,setSaved]=useState(false);
  return <>
    <Header eyebrow="ACOMPANHAMENTO SUPERVISIONADO" title="Idosos acompanhados" text="Consulte vínculos, histórico e registre informações de cada encontro."/>
    <div className="privacy-note"><Icon name="shield"/><div><strong>Privacidade e cuidado</strong><span>Telefones, endereços particulares e dados sensíveis não são exibidos. Todas as visitas são presenciais e supervisionadas.</span></div></div>
    <div className="follow-grid"><aside className="senior-list">{seniors.map(s=><button className={`card senior ${selected===s?"active":""}`} key={s.name} onClick={()=>setSelected(s)}><span className={s.tone}>{s.initials}</span><div><strong>{s.name}</strong><small>{s.age} anos · {s.group}</small><em>Próxima: {s.next}</em></div></button>)}</aside>
      <section className="card senior-detail"><header><span className={selected.tone}>{selected.initials}</span><div><p>{selected.group}</p><h2>{selected.name}</h2><small>{selected.age} anos · Acompanhamento ativo</small></div><i className="badge green">Vínculo ativo</i></header>
        <div className="interest"><Icon name="users"/><div><strong>Interesses e preferências</strong><span>{selected.note}</span></div></div>
        <div className="history-title"><h3>Histórico de visitas</h3><span>{selected.visits} encontros realizados</span></div>
        {records.filter((_,i)=>i<2).map(r=><div className="visit-history" key={r[0]}><time>{r[0].slice(0,6)}</time><span><Icon name="check" size={13}/></span><div><strong>{r[1]}</strong><small>{r[3]} · {r[4]}</small></div><i className="badge green">Concluída</i></div>)}
      </section>
    </div>
    <form className="card activity-form" onSubmit={e=>{e.preventDefault();setSaved(true)}}>
      <div className="section-title"><div><span>NOVO ACOMPANHAMENTO</span><h2>Registrar atividades da visita</h2></div>{saved&&<i className="badge green">Registro salvo</i>}</div>
      <div className="form-grid"><label>Idoso acompanhado<select value={selected.name} onChange={e=>setSelected(seniors.find(s=>s.name===e.target.value)??seniors[0])}>{seniors.map(s=><option key={s.name}>{s.name}</option>)}</select></label><label>Atividades realizadas<input required placeholder="Ex.: caminhada leve, conversa e leitura"/></label></div>
      <label>Relato do encontro<textarea required rows={3} placeholder="Descreva de forma objetiva como foi a visita e os resultados observados."/></label>
      <label>Observações privadas para o supervisor<textarea rows={2} placeholder="Mudanças de humor, dificuldades ou situações que mereçam acompanhamento."/></label>
      <AudioRecorder/>
      <footer><span><Icon name="shield" size={16}/> O conteúdo será revisado pela supervisão antes de compor o boletim familiar.</span><button className="primary" type="submit"><Icon name="check" size={15}/> Salvar acompanhamento</button></footer>
    </form>
  </>;
}

function Internship() {
  const [showForm,setShowForm]=useState(false); const [saved,setSaved]=useState(false);
  return <>
    <Header eyebrow="CARGA HORÁRIA" title="Registro de estágio" text="Registre suas atividades e acompanhe a validação pela supervisão." action="Novo registro" onAction={()=>setShowForm(!showForm)}/>
    {showForm&&<form className="card internship-form" onSubmit={e=>{e.preventDefault();setSaved(true);setShowForm(false)}}><div className="section-title"><div><span>NOVO REGISTRO</span><h2>Informações da atividade</h2></div></div><div className="form-grid three"><label>Data<input required type="date" defaultValue="2025-03-18"/></label><label>Horário de início<input required type="time" defaultValue="14:30"/></label><label>Horário de término<input required type="time" defaultValue="15:30"/></label></div><label>Descrição do trabalho realizado<textarea required rows={3} placeholder="Descreva as atividades desenvolvidas..."/></label><div className="form-grid"><label>Resultado produzido<input required placeholder="Ex.: boletim familiar e registro de visita"/></label><label>Carga horária registrada<input required defaultValue="1h00"/></label></div><footer><button type="button" onClick={()=>setShowForm(false)}>Cancelar</button><button className="primary">Enviar para validação</button></footer></form>}
    {saved&&<div className="success-toast"><Icon name="check"/> Registro enviado para validação da supervisora.</div>}
    <div className="record-summary"><article className="card"><span><Icon name="clock"/></span><div><small>Total validado</small><strong>84h15</strong></div></article><article className="card"><span><Icon name="file"/></span><div><small>Em análise</small><strong>1h45</strong></div></article><article className="card"><span><Icon name="trend"/></span><div><small>Média semanal</small><strong>6h20</strong></div></article></div>
    <section className="card table-card"><div className="section-title"><div><span>HISTÓRICO</span><h2>Registros de atividades</h2></div><button>Exportar relatório</button></div><div className="table-wrap"><table><thead><tr><th>Data</th><th>Atividade</th><th>Idoso / grupo</th><th>Horário</th><th>Carga horária</th><th>Situação</th></tr></thead><tbody>{records.map(r=><tr key={r[0]}><td>{r[0]}</td><td><strong>{r[1]}</strong></td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td><td><span className={`status ${r[5]==="Validado"?"valid":r[5]==="Em análise"?"pending":"adjust"}`}>{r[5]}</span></td></tr>)}</tbody></table></div></section>
  </>;
}

function Academic() {
  const participation=[74,82,78,91,86,94];
  return <>
    <Header eyebrow="DESENVOLVIMENTO ACADÊMICO" title="Meu estágio" text="Acompanhe seus dados acadêmicos, documentos e participação no projeto."/>
    <div className="academic-grid"><section className="card profile-academic"><div className="academic-hero"><span>LA</span><div><p>ESTUDANTE</p><h2>Lucas Almeida</h2><small>Matrícula 202104582 · 7º período</small></div></div><dl><div><dt>Universidade</dt><dd>Universidade Federal de Minas Gerais</dd></div><div><dt>Curso</dt><dd>Fisioterapia · Bacharelado</dd></div><div><dt>Período do estágio</dt><dd>03 fev — 30 mai 2025</dd></div><div><dt>Carga horária</dt><dd>120 horas obrigatórias</dd></div></dl></section>
      <section className="card supervisor"><div className="section-title"><div><span>SUPERVISÃO</span><h2>Supervisora responsável</h2></div></div><div className="supervisor-person"><span>MC</span><div><strong>Profa. Maria Clara Nogueira</strong><small>Fisioterapeuta · CREFITO 4/18542-F</small></div></div><p><Icon name="graduation" size={17}/> Professora orientadora · Departamento de Fisioterapia</p><p><Icon name="message" size={17}/> Plantão de dúvidas: terças e quintas, 17h às 18h</p><button>Enviar mensagem acadêmica</button></section>
    </div>
    <div className="academic-grid lower"><section className="card agreement"><div className="section-title"><div><span>CONVÊNIO</span><h2>Informações institucionais</h2></div><i className="badge green">Vigente</i></div><dl><div><dt>Instituição concedente</dt><dd>Rede de Longevidade Ativa</dd></div><div><dt>Número do convênio</dt><dd>UFMG–RLA 2025/018</dd></div><div><dt>Vigência</dt><dd>01/02/2025 a 31/01/2027</dd></div><div><dt>Seguro</dt><dd>Apólice estudantil ativa</dd></div></dl></section>
      <section className="card participation"><div className="section-title"><div><span>PARTICIPAÇÃO</span><h2>Presença no projeto</h2></div><b>88%</b></div><div className="bars">{participation.map((v,i)=><div key={i}><i style={{height:`${v}%`}}/><span>{["OUT","NOV","DEZ","JAN","FEV","MAR"][i]}</span></div>)}</div><p><Icon name="trend" size={16}/> Participação 8% acima da média da turma</p></section>
    </div>
    <section className="card documents"><div className="section-title"><div><span>DOCUMENTOS</span><h2>Documentos do estágio</h2></div><button>Ver todos</button></div>{[["Termo de compromisso de estágio","Assinado em 03 fev 2025","Assinado"],["Plano de atividades","Atualizado em 10 fev 2025","Aprovado"],["Relatório parcial","Prazo: 04 abr 2025","Pendente"],["Ficha de frequência — março","Atualizada hoje","Em andamento"]].map(d=><div className="doc-row" key={d[0]}><span><Icon name="file" size={18}/></span><div><strong>{d[0]}</strong><small>{d[1]}</small></div><i className={`status ${d[2]==="Pendente"?"adjust":"valid"}`}>{d[2]}</i><button aria-label={`Baixar ${d[0]}`}><Icon name="download" size={17}/></button></div>)}</section>
  </>;
}

const nav: {id:Page;label:string;icon:IconName}[] = [
  {id:"inicio",label:"Visão geral",icon:"home"},{id:"agenda",label:"Minha agenda",icon:"calendar"},{id:"acompanhamento",label:"Acompanhamento",icon:"users"},{id:"estagio",label:"Registro de estágio",icon:"file"},{id:"academico",label:"Desenvolvimento acadêmico",icon:"book"}
];

export default function App() {
  const [page,setPage]=useState<Page>("inicio"); const [menuOpen,setMenuOpen]=useState(false); const [profileOpen,setProfileOpen]=useState(false); const [notifications,setNotifications]=useState(true);
  const title=useMemo(()=>nav.find(n=>n.id===page)?.label??"",[page]);
  const go=(p:Page)=>{setPage(p);setMenuOpen(false);window.scrollTo({top:0,behavior:"smooth"})};
  return <div className="shell">
    <aside className={`sidebar ${menuOpen?"open":""}`}>
      <div className="brand"><div className="brand-mark"><span/><span/><span/></div><div><strong>Rede de</strong><strong>Longevidade Ativa</strong></div><button className="mobile-close" onClick={()=>setMenuOpen(false)}><Icon name="close"/></button></div>
      <div className="sidebar-label">PAINEL DO ESTUDANTE</div><nav>{nav.map(n=><button className={page===n.id?"active":""} onClick={()=>go(n.id)} key={n.id}><Icon name={n.icon} size={19}/><span>{n.label}</span>{n.id==="estagio"&&<i>1</i>}</button>)}</nav>
      <div className="hours-side"><span>PROGRESSO DO ESTÁGIO</span><strong>86 de 120 horas</strong><div><i/></div><small>72% da carga horária concluída</small><button onClick={()=>go("academico")}>Ver detalhes acadêmicos</button></div>
      <div className="secure"><Icon name="shield" size={14}/> Dados protegidos · LGPD</div>
    </aside>
    {menuOpen&&<button className="backdrop" aria-label="Fechar menu" onClick={()=>setMenuOpen(false)}/>}
    <div className="main">
      <header className="topbar"><button className="menu-button" onClick={()=>setMenuOpen(true)}><Icon name="menu"/></button><span className="mobile-title">{title}</span><div className="active-status"><i/> Estágio supervisionado ativo</div><div className="top-actions"><div className="notification-wrap"><button className="bell" onClick={()=>setNotifications(!notifications)}><Icon name="bell" size={19}/><i>3</i></button>{notifications&&<div className="notification-pop"><strong>Notificações</strong><button onClick={()=>go("agenda")}><span>Visita em 2 horas</span><small>Encontre a supervisora na recepção.</small></button><button onClick={()=>go("estagio")}><span>Registro validado</span><small>Atividade de 14 de março aprovada.</small></button><button onClick={()=>go("academico")}><span>Documento pendente</span><small>Relatório parcial vence em 4 de abril.</small></button></div>}</div><div className="profile-wrap"><button className="profile" onClick={()=>setProfileOpen(!profileOpen)}><span>LA</span><div><strong>Lucas Almeida</strong><small>Estudante · Fisioterapia</small></div><Icon name="arrow" size={14}/></button>{profileOpen&&<div className="profile-menu"><strong>Lucas Almeida</strong><span>UFMG · 7º período</span><hr/><button onClick={()=>go("academico")}>Meu perfil acadêmico</button><button>Preferências</button><button>Sair</button></div>}</div></div></header>
      <main className="content">{page==="inicio"&&<Dashboard go={go}/>} {page==="agenda"&&<Agenda/>} {page==="acompanhamento"&&<FollowUp/>} {page==="estagio"&&<Internship/>} {page==="academico"&&<Academic/>}</main>
      <footer><span>Rede de Longevidade Ativa · Painel do Estudante</span><span>Suporte acadêmico: segunda a sexta, das 8h às 18h</span></footer>
    </div>
  </div>;
}
