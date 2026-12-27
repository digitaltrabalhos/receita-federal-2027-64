import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ListChecks,
  Play,
  Check,
  ShieldCheck,
} from "lucide-react";
import photo from "@/assets/receita-building.png.asset.json";
import { RolePicker, useStudy } from "@/components/study/store";
import { Evolution } from "@/components/study/layout";
import { metadata } from "@/lib/study-data";
export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Início",
      "Questões comentadas, plano de estudos e materiais para sua preparação para a Receita Federal.",
    ),
  component: Index,
});
const cards = [
  {
    to: "/questoes",
    Icon: ListChecks,
    title: "Banco de questões",
    text: "Escolha o assunto e pratique. Aprenda com cada resposta.",
    tag: "PRATIQUE E EVOLUA",
    color: "blue",
  },
  {
    to: "/materiais",
    Icon: BookOpen,
    title: "Materiais de estudo",
    text: "Suas apostilas organizadas por cargo e disciplina.",
    tag: "CONHECIMENTO À MÃO",
    color: "gold",
  },
  {
    to: "/plano",
    Icon: CalendarDays,
    title: "Plano de estudos",
    text: "Organize sua rotina e dê o próximo passo todos os dias.",
    tag: "SUA ROTINA, SEU RITMO",
    color: "purple",
  },
] as const;
function Index() {
  const { ready } = useStudy();
  return (
    <main>
      <section className="hero">
        <div className="hero-photo">
          <img
            src={photo.url}
            alt="Prédio moderno com fachada de vidro azul e árvores, imagem ilustrativa gerada"
            fetchPriority="high"
          />
        </div>
        <div className="hero-stripe" />
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-pill">PREPARAÇÃO PARA O CONCURSO</span>
            <h1>
              Receita Federal
              <br />
              <span>2027</span>
            </h1>
            <h2>Sua preparação começa aqui.</h2>
            <p>
              Questões, apostilas e um plano de estudos
              <br className="desktop-break" /> para transformar dedicação em conquista.
            </p>
            <Link to="/questoes" className="button button-gold">
              <Play size={19} fill="currentColor" />
              Começar a estudar
              <ArrowRight size={20} />
            </Link>
            <div className="hero-detail">
              <ShieldCheck size={16} />
              Seu futuro merece uma boa preparação.
            </div>
          </div>
        </div>
      </section>
      <div className="container home-content">
        <RolePicker />
        <div className="section-title">
          <div>
            <span className="eyebrow">UM PASSO DE CADA VEZ</span>
            <h2>O que vamos estudar hoje?</h2>
          </div>
          <span className="local-indicator">
            <span />
            {ready ? "Progresso salvo neste navegador" : "Preparando sua jornada…"}
          </span>
        </div>
        <div className="access-grid">
          {cards.map(({ to, Icon, title, text, tag, color }) => (
            <Link key={to} to={to} className={`access-card ${color}`}>
              <div className="card-icon">
                <Icon strokeWidth={1.7} />
                <span>
                  <Check size={14} strokeWidth={3} />
                </span>
              </div>
              <span className="card-tag">{tag}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="card-bottom">
                Acessar
                <span className="round-arrow">
                  <ArrowRight size={19} />
                </span>
              </span>
            </Link>
          ))}
        </div>
        <Evolution />
        <div className="home-note">
          <BookOpen size={16} />
          <span>A constância de hoje é a conquista de amanhã. Vamos juntos?</span>
        </div>
      </div>
    </main>
  );
}
