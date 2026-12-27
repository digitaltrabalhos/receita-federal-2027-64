import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, Check, Clock3, Pencil, ArrowRight } from "lucide-react";
import { z } from "zod";
import { RolePicker, useStudy, defaultPlan } from "@/components/study/store";
import { PageHeading } from "@/components/study/layout";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { buildSchedule, metadata, roleNames, type Plan } from "@/lib/study-data";
export const Route = createFileRoute("/plano")({
  validateSearch: z.object({ semana: z.number().optional() }),
  head: () =>
    metadata(
      "Plano de estudos",
      "Crie seu cronograma por cargo, dias disponíveis e tempo de estudo. Acompanhe cada atividade.",
    ),
  component: StudyPlan,
});
const days = [
  { n: 1, label: "Seg" },
  { n: 2, label: "Ter" },
  { n: 3, label: "Qua" },
  { n: 4, label: "Qui" },
  { n: 5, label: "Sex" },
  { n: 6, label: "Sáb" },
  { n: 0, label: "Dom" },
];
function StudyPlan() {
  const { state, update, ready } = useStudy();
  const [draft, setDraft] = useState<Plan | null>(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const saved = state.plans[state.role];
  const plan = draft ?? saved ?? defaultPlan();
  const { semana } = Route.useSearch();
  const navigate = Route.useNavigate();
  const week = Math.max(
    1,
    Math.min(saved?.weeks ?? 1, Number.isFinite(semana) ? (semana ?? 1) : 1),
  );
  const schedule = saved ? buildSchedule(state.role, saved) : [];
  const done = schedule.filter((s) => state.completed.includes(s.id)).length;
  const start = saved ? new Date(`${saved.start}T12:00:00`) : new Date();
  start.setDate(start.getDate() + (week - 1) * 7);
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });
  return (
    <main className="container inner-page">
      <PageHeading
        eyebrow="SUA ROTINA, SEU RITMO"
        title="Plano de estudos"
        description="Transforme seu objetivo em uma rotina possível. Monte um cronograma que combina com você."
      />
      <div
        onClick={() => {
          setDraft(null);
          setEditing(false);
          setError("");
        }}
      >
        <RolePicker />
      </div>
      {(!saved || editing) && (
        <section className="plan-config panel">
          <div className="panel-title">
            <CalendarDays />
            <div>
              <h2>{saved ? "Ajustar seu cronograma" : "Vamos organizar sua preparação?"}</h2>
              <p>
                Plano para {roleNames[state.role]} · Você escolhe o tempo, nós distribuímos as
                matérias.
              </p>
            </div>
          </div>
          <div className="plan-fields">
            <div className="filter-field">
              <label htmlFor="start-date">Data de início</label>
              <input
                id="start-date"
                type="date"
                value={plan.start}
                onChange={(e) => setDraft({ ...plan, start: e.target.value })}
              />
            </div>
            <div className="filter-field">
              <label id="hours-label">Horas por dia</label>
              <Select
                value={String(plan.hours)}
                onValueChange={(v) => setDraft({ ...plan, hours: Number(v) })}
              >
                <SelectTrigger aria-labelledby="hours-label">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[0.5, 1, 1.5, 2, 3, 4, 6, 8].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n === 0.5 ? "30 minutos" : `${n} ${n === 1 ? "hora" : "horas"}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="filter-field">
              <label id="weeks-label">Duração do plano</label>
              <Select
                value={String(plan.weeks)}
                onValueChange={(v) => setDraft({ ...plan, weeks: Number(v) })}
              >
                <SelectTrigger aria-labelledby="weeks-label">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 4, 8, 12].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n} {n === 1 ? "semana" : "semanas"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <fieldset className="study-days">
            <legend>Em quais dias você vai estudar?</legend>
            <div>
              {days.map(({ n, label }) => (
                <button
                  type="button"
                  key={n}
                  aria-pressed={plan.days.includes(n)}
                  className={plan.days.includes(n) ? "selected" : ""}
                  onClick={() =>
                    setDraft({
                      ...plan,
                      days: plan.days.includes(n)
                        ? plan.days.filter((d) => d !== n)
                        : [...plan.days, n],
                    })
                  }
                >
                  {label}
                  {plan.days.includes(n) && <Check size={14} />}
                </button>
              ))}
            </div>
          </fieldset>
          <p className="small-note">
            Distribuição equilibrada de matérias com teoria, exercícios e revisão. Ajuste conforme
            seu edital e suas necessidades.
          </p>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <div className="form-actions">
            {saved && (
              <button
                className="button button-outline"
                onClick={() => {
                  setEditing(false);
                  setDraft(null);
                }}
              >
                Cancelar
              </button>
            )}
            <button
              className="button button-gold"
              disabled={!ready}
              onClick={() => {
                if (!plan.days.length) {
                  setError("Escolha pelo menos um dia para estudar.");
                  return;
                }
                if (!plan.start || !buildSchedule(state.role, plan).length) {
                  setError("Informe uma data de início válida.");
                  return;
                }
                update((s) => ({ ...s, plans: { ...s.plans, [s.role]: plan } }));
                setEditing(false);
                setDraft(null);
                setError("");
                navigate({ to: ".", search: {} });
              }}
            >
              {" "}
              {saved ? "Salvar ajustes" : "Criar meu cronograma"}
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      )}
      {saved && !editing && (
        <>
          <div className="plan-summary panel">
            <div>
              <span className="eyebrow">SEU COMPROMISSO COM O FUTURO</span>
              <h2>{roleNames[state.role]}</h2>
              <p>
                {saved.hours} h por dia · {saved.days.length} dias na semana · {saved.weeks} semanas
              </p>
            </div>
            <button
              className="button button-outline"
              onClick={() => {
                setDraft(saved);
                setEditing(true);
              }}
            >
              <Pencil size={16} />
              Ajustar plano
            </button>
            <div className="plan-progress">
              <strong>
                {done} de {schedule.length} atividades concluídas
              </strong>
              <div className="progress-track">
                <span
                  style={{ width: `${schedule.length ? (done / schedule.length) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
          <div className="week-header">
            <h2>Seu cronograma</h2>
            <Select
              value={String(week)}
              onValueChange={(v) => navigate({ to: ".", search: { semana: Number(v) } })}
            >
              <SelectTrigger aria-label="Semana do cronograma" className="week-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: saved.weeks }, (_, i) => (
                  <SelectItem key={i} value={String(i + 1)}>
                    Semana {i + 1}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="schedule-grid">
            {dates.map((date) => {
              const sessions = schedule.filter((s) => s.date === date);
              return (
                <section key={date} className="day-card">
                  <div className="day-title">
                    <strong>
                      {new Date(`${date}T12:00:00`).toLocaleDateString("pt-BR", {
                        weekday: "long",
                      })}
                    </strong>
                    <span>
                      {new Date(`${date}T12:00:00`).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "short",
                      })}
                    </span>
                  </div>
                  {sessions.length ? (
                    sessions.map((s) => (
                      <button
                        key={s.id}
                        className={`session ${state.completed.includes(s.id) ? "done" : ""}`}
                        aria-pressed={state.completed.includes(s.id)}
                        aria-label={`Concluir ${s.subject} em ${date}`}
                        onClick={() =>
                          update((v) => ({
                            ...v,
                            completed: v.completed.includes(s.id)
                              ? v.completed.filter((id) => id !== s.id)
                              : [...v.completed, s.id],
                          }))
                        }
                      >
                        <span className="session-check">
                          {state.completed.includes(s.id) && <Check size={14} />}
                        </span>
                        <span>
                          <strong>{s.subject}</strong>
                          <small>{s.kind}</small>
                          <span className="session-time">
                            <Clock3 size={13} />
                            {s.minutes} min
                          </span>
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="rest-day">
                      Dia de descanso
                      <br />
                      <small>Recarregue para continuar.</small>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
          <p className="small-note">
            Clique em uma atividade para marcar como concluída. Clique novamente para desmarcar.
          </p>
        </>
      )}
    </main>
  );
}
