import { useState, type ReactNode } from "react";
import { ArrowRight, ListChecks } from "lucide-react";

export function PracticeGate({ ready, children }: { ready: boolean; children: ReactNode }) {
  const [started, setStarted] = useState(false);
  if (started) return <>{children}</>;
  return (
    <section className="empty-state" aria-label="Preparar questões">
      <ListChecks size={42} />
      <h2>Escolha o que você quer estudar</h2>
      <p>
        Selecione o cargo, a área e o assunto acima. As questões aparecerão somente quando você
        clicar no botão.
      </p>
      <button
        type="button"
        className="button button-navy"
        disabled={!ready}
        onClick={() => setStarted(true)}
      >
        Exibir questões
        <ArrowRight size={17} />
      </button>
    </section>
  );
}
