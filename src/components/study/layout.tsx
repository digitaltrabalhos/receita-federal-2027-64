import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  Home,
  ListChecks,
  BookOpen,
  CalendarDays,
  Menu,
  X,
  Check,
  ShieldCheck,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";
import { useStudy } from "./store";
const nav = [
  { to: "/", label: "Início", Icon: Home },
  { to: "/questoes", label: "Questões", Icon: ListChecks },
  { to: "/materiais", label: "Materiais", Icon: BookOpen },
  { to: "/plano", label: "Plano de estudos", Icon: CalendarDays },
] as const;
export function Brand() {
  return (
    <span className="brand">
      <span className="brand-icon">
        <BookOpen strokeWidth={1.7} />
        <Check className="brand-check" strokeWidth={4} />
      </span>
      <span>
        Receita Federal<strong>2027</strong>
      </span>
    </span>
  );
}
export function AppHeader() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" aria-label="Receita Federal 2027 — Início">
            <Brand />
          </Link>
          <nav aria-label="Navegação principal" className="desktop-nav">
            {nav.map(({ to, label, Icon }) => (
              <Link key={to} to={to} className={path === to ? "active" : ""}>
                <Icon size={19} />
                {label}
              </Link>
            ))}
          </nav>
          <button
            className="menu-toggle"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="mobile-menu" aria-label="Menu móvel">
            {nav.map(({ to, label, Icon }) => (
              <Link to={to} key={to} onClick={() => setOpen(false)}>
                <Icon size={20} />
                {label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <nav className="bottom-nav" aria-label="Navegação inferior">
        {nav.map(({ to, label, Icon }) => (
          <Link key={to} to={to} className={path === to ? "active" : ""}>
            <Icon size={22} />
            <span>{label === "Plano de estudos" ? "Plano" : label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
export function AppFooter() {
  return (
    <footer className="site-footer container">
      <span>
        Receita Federal 2027 <span className="footer-divider">·</span> Cada passo aproxima você do
        seu objetivo.
      </span>
      <span>Plataforma independente, sem vínculo com a Receita Federal.</span>
    </footer>
  );
}
export function StorageNotice() {
  const { warning } = useStudy();
  return warning ? (
    <div className="container storage-warning" role="alert">
      {warning}
    </div>
  ) : null;
}
export function Evolution() {
  const { state } = useStudy();
  const total = Object.keys(state.answers).length;
  return (
    <section className="evolution">
      <div className="evolution-title">
        <ChartNoAxesColumnIncreasing />
        <h2>Acompanhe sua evolução</h2>
      </div>
      <div className="evolution-copy">
        <span>Seu progresso salvo no navegador.</span>
        <small>Sem login. Sem complicação. Só você e o seu objetivo.</small>
      </div>
      <span className="evolution-badge">
        <ShieldCheck size={18} />
        {total ? `${total} questões respondidas` : "Sua jornada começa aqui"}
      </span>
    </section>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
