import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Target,
  CircleX,
  BookOpen,
  GraduationCap,
  Lightbulb,
  ShieldCheck,
  MessageSquareText,
} from "lucide-react";
import { z } from "zod";
import { RolePicker, useStudy } from "@/components/study/store";
import { PracticeGate } from "@/components/study/practice-gate";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { filterQuestions, roleQuestionSubjects, metadata, questionNotice } from "@/lib/study-data";
export const Route = createFileRoute("/questoes")({
  validateSearch: z.object({
    assunto: z.string().optional(),
    modo: z.string().optional(),
    area: z.string().optional(),
    pagina: z.number().optional(),
    quantidade: z.number().optional(),
  }),
  head: () =>
    metadata(
      "Questões comentadas",
      "Pratique conhecimentos gerais e específicos por cargo e assunto, com comentários explicativos e progresso salvo no navegador.",
    ),
  component: Questions,
});
function Questions() {
  const { state, update, ready } = useStudy();
  const { assunto, modo, area, pagina, quantidade } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [choices, setChoices] = useState<Record<string, number>>({});
  const knowledge = area === "especificos" ? "especificos" : "gerais";
  const topics = roleQuestionSubjects(state.role, knowledge);
  const subject = assunto && topics.includes(assunto) ? assunto : "todos";
  const all = filterQuestions(state.role, subject, knowledge);
  const list =
    modo === "pendentes"
      ? all.filter((q) => state.answers[q.id] === undefined)
      : modo === "incorretas"
        ? all.filter((q) => state.answers[q.id] !== undefined && state.answers[q.id] !== q.answer)
        : all;
  const answered = all.filter((q) => state.answers[q.id] !== undefined);
  const correct = answered.filter((q) => state.answers[q.id] === q.answer).length;
  const questionLimit = Math.max(1, Math.min(1000, quantidade ?? 10));
  const sessionList = list.slice(0, questionLimit);
  const sessionAnswered = sessionList.filter((q) => state.answers[q.id] !== undefined).length;
  const sessionProgress = sessionList.length
    ? Math.round((sessionAnswered / sessionList.length) * 100)
    : 0;
  const page = Math.max(
    1,
    Math.min(
      Math.max(1, Math.ceil(sessionList.length / 6)),
      Number.isFinite(pagina) ? Math.floor(pagina ?? 1) : 1,
    ),
  );
  const shown = sessionList.slice((page - 1) * 6, page * 6);
  return (
    <main className="container inner-page questions-page">
      <section className="questions-intro">
        <div>
          <span className="questions-eyebrow">
            <GraduationCap size={16} />
            APRENDER. PRATICAR. CONQUISTAR.
          </span>
          <h1>
            Questões <span>comentadas</span>
          </h1>
          <p>
            Mais do que acertar: entenda o raciocínio e transforme cada resposta em aprendizado.
          </p>
          <div className="intro-tags">
            <span>
              <MessageSquareText size={14} />
              Correção explicativa
            </span>
            <span>
              <ShieldCheck size={14} />
              Progresso no navegador
            </span>
          </div>
        </div>
        <div className="intro-art" aria-hidden="true">
          <BookOpen />
          <span>
            <CheckCircle2 />
          </span>
        </div>
      </section>
      <RolePicker />
      <div className="knowledge-tabs" role="group" aria-label="Área de conhecimento">
        {(
          [
            {
              value: "gerais",
              title: "Conhecimentos gerais",
              text: "Fortaleça sua base",
              Icon: BookOpen,
            },
            {
              value: "especificos",
              title: "Conhecimentos específicos",
              text: "Aprofunde sua preparação",
              Icon: GraduationCap,
            },
          ] as const
        ).map(({ value, title, text, Icon }) => (
          <button
            key={value}
            className={`knowledge-tab ${value} ${knowledge === value ? "active" : ""}`}
            aria-pressed={knowledge === value}
            onClick={() =>
              navigate({
                to: ".",
                search: (prev) => ({ ...prev, area: value, assunto: undefined, pagina: undefined }),
              })
            }
          >
            <span className="knowledge-icon">
              <Icon size={24} />
            </span>
            <span>
              <strong>{title}</strong>
              <small>{text}</small>
            </span>
            <span className="knowledge-check">
              {knowledge === value && <CheckCircle2 size={20} />}
            </span>
          </button>
        ))}
      </div>
      <div className="practice-summary">
        <div>
          <Target size={23} />
          <span>
            <small>SEU APROVEITAMENTO</small>
            <strong>
              {answered.length
                ? `${Math.round((correct / answered.length) * 100)}% de acertos`
                : "Comece no seu ritmo"}
            </strong>
          </span>
        </div>
        <div>
          <Lightbulb size={23} />
          <span>
            <small>APRENDA COM CADA RESPOSTA</small>
            <strong>Comentários após a correção</strong>
          </span>
        </div>
      </div>
      <div className="filter-panel question-filters">
        <div className="filter-field">
          <label id="subject-label">Assunto</label>
          <Select
            value={subject}
            onValueChange={(v) =>
              navigate({
                to: ".",
                search: (prev) => ({
                  ...prev,
                  assunto: v === "todos" ? undefined : v,
                  pagina: undefined,
                }),
              })
            }
          >
            <SelectTrigger aria-labelledby="subject-label">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os assuntos</SelectItem>
              {topics.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="filter-field">
          <label id="status-label">O que você quer praticar?</label>
          <Select
            value={
              modo === "pendentes" ? "pendentes" : modo === "incorretas" ? "incorretas" : "todas"
            }
            onValueChange={(v) =>
              navigate({
                to: ".",
                search: (prev) => ({
                  ...prev,
                  modo: v === "todas" ? undefined : v,
                  pagina: undefined,
                }),
              })
            }
          >
            <SelectTrigger aria-labelledby="status-label">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todas as questões</SelectItem>
              <SelectItem value="pendentes">Não respondidas</SelectItem>
              <SelectItem value="incorretas">Revisar meus erros</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="filter-field quantity-field">
          <label id="quantity-label">Quantidade de questões</label>
          <Select
            value={String(questionLimit)}
            onValueChange={(v) =>
              navigate({
                to: ".",
                search: (prev) => ({ ...prev, quantidade: Number(v), pagina: undefined }),
              })
            }
          >
            <SelectTrigger aria-labelledby="quantity-label">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 15, 20, 30, 50].map((n) => (
                <SelectItem key={n} value={String(n)}>{n} questões</SelectItem>
              ))}
              <SelectItem value="1000">Todas as questões</SelectItem>
            </SelectContent>
          </Select>
          <small>Escolha o tamanho do seu treino.</small>
        </div>
      </div>
      <p className="content-disclaimer">
        Disciplinas conforme o{" "}
        <a href={questionNotice.url} target="_blank" rel="noopener noreferrer">
          {questionNotice.title}
        </a>
        . Conhecimentos gerais correspondem aos conhecimentos básicos do edital. Questões autorais
        de prática, não questões oficiais. Há exercícios em todas as disciplinas; isso não significa
        cobertura integral de cada tópico do edital.
      </p>
      <PracticeGate
        key={JSON.stringify([state.role, knowledge, subject, modo ?? "todas", questionLimit])}
        ready={ready}
      >
        <section className="session-progress-panel" aria-label="Progresso do treino">
          <div className="session-progress-copy">
            <span><strong>{sessionAnswered}</strong> de {sessionList.length} respondidas</span>
            <span>{sessionProgress}% concluído · {all.length} disponíveis neste filtro</span>
          </div>
          <div
            className="session-progress-track"
            role="progressbar"
            aria-label="Questões respondidas neste treino"
            aria-valuemin={0}
            aria-valuemax={sessionList.length}
            aria-valuenow={sessionAnswered}
          >
            <span style={{ width: String(sessionProgress) + "%" }} />
          </div>
        </section>
        <div className="question-list">
          {shown.map((q) => {
            const saved = state.answers[q.id];
            const chosen = choices[q.id];
            const done = saved !== undefined;
            return (
              <article className={`question-card question-professional ${knowledge}`} key={q.id}>
                <div className="question-top">
                  <span className="question-area">
                    <span />
                    {knowledge === "gerais" ? "CONHECIMENTOS GERAIS" : "CONHECIMENTOS ESPECÍFICOS"}
                  </span>
                  <span className="subject-badge">{q.subject}</span>
                  <span
                    className={`answer-status ${done ? (saved === q.answer ? "success" : "failure") : "pending"}`}
                  >
                    {done ? (saved === q.answer ? "Correta" : "Revisar") : "Para praticar"}
                  </span>
                </div>
                <h2>{q.text}</h2>
                <div className="answer-options" role="group" aria-label={`Alternativas: ${q.text}`}>
                  {q.options.map((option, i) => (
                    <button
                      key={option}
                      disabled={done || !ready}
                      aria-pressed={(done ? saved : chosen) === i}
                      className={`answer-option ${(done ? saved : chosen) === i ? "chosen" : ""} ${done && i === q.answer ? "correct" : ""} ${done && saved === i && saved !== q.answer ? "incorrect" : ""}`}
                      onClick={() => setChoices((c) => ({ ...c, [q.id]: i }))}
                    >
                      <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                      <span>{option}</span>
                      {done && i === q.answer && <CheckCircle2 size={20} />}
                    </button>
                  ))}
                </div>
                {done ? (
                  <section
                    className={`commented-answer ${saved === q.answer ? "success" : "failure"}`}
                    aria-label="Comentário da questão"
                  >
                    <div className="correction-result" role="status">
                      {saved === q.answer ? <CheckCircle2 size={21} /> : <CircleX size={21} />}
                      <div>
                        <strong>
                          {saved === q.answer
                            ? "Muito bem! Resposta correta."
                            : "Um erro também ensina. Vamos revisar?"}
                        </strong>
                        <span>Gabarito: alternativa {String.fromCharCode(65 + q.answer)}</span>
                      </div>
                    </div>
                    <div className="comment-body">
                      <h3>
                        <MessageSquareText size={18} />
                        Comentário da questão
                      </h3>
                      <p>{q.explanation}</p>
                      <div className="comment-tip">
                        <Lightbulb size={16} />
                        <span>
                          Antes de avançar, releia o comentário e identifique o conceito que
                          resolveu a questão.
                        </span>
                      </div>
                      <button
                        className="text-button"
                        onClick={() => {
                          update((s) => {
                            const a = { ...s.answers };
                            delete a[q.id];
                            return { ...s, answers: a };
                          });
                          setChoices((c) => {
                            const a = { ...c };
                            delete a[q.id];
                            return a;
                          });
                        }}
                      >
                        <RotateCcw size={15} />
                        Refazer questão
                      </button>
                    </div>
                  </section>
                ) : (
                  <div className="question-actions">
                    <span>
                      <MessageSquareText size={15} />
                      Responda para ver o gabarito e o comentário.
                    </span>
                    <button
                      className="button button-navy"
                      disabled={chosen === undefined || !ready}
                      onClick={() => {
                        if (chosen !== undefined)
                          update((s) => ({ ...s, answers: { ...s.answers, [q.id]: chosen } }));
                      }}
                    >
                      Confirmar resposta
                      <ArrowRight size={17} />
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
        {!sessionList.length && (
          <div className="empty-state">
            <Target size={42} />
            <h2>
              {modo === "incorretas"
                ? "Nenhum erro para revisar por aqui"
                : modo === "pendentes"
                  ? "Você concluiu as questões deste filtro!"
                  : "Ainda não há questões para este assunto"}
            </h2>
            <p>
              {modo === "incorretas"
                ? "Continue praticando ou explore outro assunto."
                : modo === "pendentes"
                  ? "Escolha outro assunto ou revise as questões já respondidas."
                  : "Esta disciplina faz parte do edital, mas ainda não possui questões cadastradas. Você pode praticar outro assunto."}
            </p>
            <button
              className="button button-navy"
              onClick={() =>
                navigate({
                  to: ".",
                  search: (prev) => ({ ...prev, modo: undefined, pagina: undefined }),
                })
              }
            >
              Ver todas deste assunto
            </button>
          </div>
        )}
        {sessionList.length > 6 && (
          <nav className="question-pagination" aria-label="Navegação entre questões">
            <button
              className="button button-outline"
              disabled={page === 1}
              onClick={() => {
                navigate({ to: ".", search: (prev) => ({ ...prev, pagina: page - 1 }) });
                document.querySelector(".question-filters")?.scrollIntoView({ block: "start" });
              }}
            >
              <ArrowLeft size={17} />
              Anteriores
            </button>
            <span>Continue no seu ritmo</span>
            <button
              className="button button-navy"
              disabled={page * 6 >= sessionList.length}
              onClick={() => {
                navigate({ to: ".", search: (prev) => ({ ...prev, pagina: page + 1 }) });
                document.querySelector(".question-filters")?.scrollIntoView({ block: "start" });
              }}
            >
              Próximas
              <ArrowRight size={17} />
            </button>
          </nav>
        )}
      </PracticeGate>
    </main>
  );
}
