import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, Target, CircleX } from "lucide-react";
import { z } from "zod";
import { RolePicker, useStudy } from "@/components/study/store";
import { PageHeading } from "@/components/study/layout";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { filterQuestions, roleSubjects, metadata } from "@/lib/study-data";
export const Route = createFileRoute("/questoes")({
  validateSearch: z.object({ assunto: z.string().optional(), modo: z.string().optional() }),
  head: () =>
    metadata(
      "Questões",
      "Pratique questões autorais por cargo e assunto, com correção comentada e progresso no navegador.",
    ),
  component: Questions,
});
function Questions() {
  const { state, update, ready } = useStudy();
  const { assunto, modo } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [choices, setChoices] = useState<Record<string, number>>({});
  const topics = roleSubjects(state.role);
  const subject = assunto && topics.includes(assunto) ? assunto : "todos";
  const all = filterQuestions(state.role, subject);
  const list = modo === "pendentes" ? all.filter((q) => state.answers[q.id] === undefined) : all;
  const answered = all.filter((q) => state.answers[q.id] !== undefined);
  const correct = answered.filter((q) => state.answers[q.id] === q.answer).length;
  return (
    <main className="container inner-page">
      <PageHeading
        eyebrow="PRATIQUE E EVOLUA"
        title="Banco de questões"
        description="Uma questão de cada vez. Teste seus conhecimentos e aprenda com os comentários."
      />
      <RolePicker />
      <div className="stats-grid">
        <div>
          <ListStat label="Questões disponíveis" value={all.length} />
        </div>
        <div>
          <ListStat label="Respondidas" value={answered.length} />
        </div>
        <div>
          <ListStat
            label="Aproveitamento"
            value={`${answered.length ? Math.round((correct / answered.length) * 100) : 0}%`}
          />
        </div>
      </div>
      <div className="filter-panel">
        <div className="filter-field">
          <label id="subject-label">Assunto</label>
          <Select
            value={subject}
            onValueChange={(v) =>
              navigate({
                to: ".",
                search: (prev) => ({ ...prev, assunto: v === "todos" ? undefined : v }),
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
          <label id="status-label">Exibir questões</label>
          <Select
            value={modo === "pendentes" ? "pendentes" : "todas"}
            onValueChange={(v) =>
              navigate({
                to: ".",
                search: (prev) => ({ ...prev, modo: v === "todas" ? undefined : v }),
              })
            }
          >
            <SelectTrigger aria-labelledby="status-label">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todas as questões</SelectItem>
              <SelectItem value="pendentes">Não respondidas</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <span className="filter-count">{list.length} questões encontradas</span>
      </div>
      <p className="content-disclaimer">
        Questões autorais para prática, não retiradas de provas oficiais. O conteúdo não representa
        um edital de 2027.
      </p>
      <div className="question-list">
        {list.map((q, index) => {
          const saved = state.answers[q.id];
          const chosen = choices[q.id];
          const done = saved !== undefined;
          return (
            <article className="question-card" key={q.id}>
              <div className="question-top">
                <span className="question-number">
                  QUESTÃO {String(index + 1).padStart(2, "0")}
                </span>
                <span className="subject-badge">{q.subject}</span>
                {done && (
                  <span className={`answer-status ${saved === q.answer ? "success" : "failure"}`}>
                    {saved === q.answer ? "Correta" : "Incorreta"}
                  </span>
                )}
              </div>
              <h2>{q.text}</h2>
              <div
                className="answer-options"
                role="group"
                aria-label={`Alternativas da questão ${index + 1}`}
              >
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
                <div
                  className={`answer-explanation ${saved === q.answer ? "success" : "failure"}`}
                  role="status"
                >
                  <strong>
                    {saved === q.answer ? <CheckCircle2 size={20} /> : <CircleX size={20} />}{" "}
                    {saved === q.answer
                      ? "Muito bem! Resposta correta."
                      : `Vamos aprender! Resposta correta: ${String.fromCharCode(65 + q.answer)}.`}
                  </strong>
                  <p>{q.explanation}</p>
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
              ) : (
                <div className="question-actions">
                  <span>Selecione uma alternativa para responder.</span>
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
      {!list.length && (
        <div className="empty-state">
          <Target size={42} />
          <h2>Todas as questões deste filtro foram respondidas!</h2>
          <p>Escolha outro assunto ou revise as questões já respondidas.</p>
          <button
            className="button button-navy"
            onClick={() => navigate({ to: ".", search: (prev) => ({ ...prev, modo: undefined }) })}
          >
            Revisar questões
          </button>
        </div>
      )}
    </main>
  );
}
function ListStat({ label, value }: { label: string; value: number | string }) {
  return (
    <>
      <span>{label}</span>
      <strong>{value}</strong>
    </>
  );
}
