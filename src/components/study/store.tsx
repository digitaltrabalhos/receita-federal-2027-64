import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { z } from "zod";
import type { Role, Plan } from "@/lib/study-data";
const planSchema = z.object({
  days: z.array(z.number().int().min(0).max(6)).min(1).max(7),
  hours: z.number().min(0.5).max(8),
  start: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  weeks: z.number().int().min(1).max(12),
});
const schema = z.object({
  role: z.enum(["analista", "auditor"]),
  answers: z.record(z.string(), z.number().int().min(0).max(3)),
  completed: z.array(z.string()),
  plans: z.object({ analista: planSchema.optional(), auditor: planSchema.optional() }),
  materials: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      subject: z.string(),
      role: z.enum(["analista", "auditor", "ambos"]),
      url: z.string(),
    }),
  ),
});
export type StudyState = z.infer<typeof schema>;
const initial: StudyState = {
  role: "analista",
  answers: {},
  completed: [],
  plans: {},
  materials: [],
};
const key = "receita-federal-2027-v1";
const Context = createContext<{
  state: StudyState;
  ready: boolean;
  warning: string;
  update: (fn: (s: StudyState) => StudyState) => void;
}>({ state: initial, ready: false, warning: "", update: () => {} });
export function StudyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initial);
  const [ready, setReady] = useState(false);
  const [warning, setWarning] = useState("");
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = schema.safeParse(JSON.parse(raw));
        if (parsed.success) setState(parsed.data);
        else
          setWarning("Os dados salvos não puderam ser recuperados. Você pode começar novamente.");
      }
    } catch {
      setWarning(
        "O armazenamento do navegador está indisponível. As alterações permanecerão apenas nesta sessão.",
      );
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      setWarning(
        "Não foi possível salvar no navegador. Libere espaço ou permita o armazenamento para manter seu progresso.",
      );
    }
  }, [state, ready]);
  return (
    <Context.Provider value={{ state, ready, warning, update: (fn) => setState((s) => fn(s)) }}>
      {children}
    </Context.Provider>
  );
}
export const useStudy = () => useContext(Context);
export function defaultPlan(): Plan {
  const d = new Date();
  return {
    days: [1, 2, 3, 4, 5],
    hours: 2,
    weeks: 4,
    start: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
  };
}
export function RolePicker() {
  const { state, update, ready } = useStudy();
  return (
    <div className="role-picker">
      <div className="role-label">
        Selecione o cargo
        <br />
        <strong>que deseja se preparar:</strong>
      </div>
      <div className="role-options" role="group" aria-label="Cargo de preparação">
        {(["analista", "auditor"] as Role[]).map((r) => (
          <button
            key={r}
            type="button"
            disabled={!ready}
            aria-pressed={state.role === r}
            className={`role-option ${state.role === r ? "selected" : ""}`}
            onClick={() => update((s) => ({ ...s, role: r }))}
          >
            <span className="radio-dot" />
            {r === "analista" ? "Analista-Tributário" : "Auditor-Fiscal"}
          </button>
        ))}
      </div>
    </div>
  );
}
