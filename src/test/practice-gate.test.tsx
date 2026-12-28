import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PracticeGate } from "@/components/study/practice-gate";

afterEach(cleanup);
describe("Abertura das questões", () => {
  it("não exibe questões antes do clique, mesmo quando já estão respondidas", () => {
    render(
      <PracticeGate ready>
        <article>Questão respondida com comentário</article>
      </PracticeGate>,
    );
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Exibir questões" }));
    expect(screen.getByRole("article")).toHaveTextContent("Questão respondida com comentário");
  });
  it("exige novo clique ao trocar cargo ou filtro", () => {
    const { rerender } = render(
      <PracticeGate key="analista-gerais-portugues" ready>
        <article>Português</article>
      </PracticeGate>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Exibir questões" }));
    expect(screen.getByRole("article")).toBeInTheDocument();
    rerender(
      <PracticeGate key="auditor-especificos-auditoria" ready>
        <article>Auditoria</article>
      </PracticeGate>,
    );
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Exibir questões" }));
    expect(screen.getByRole("article")).toHaveTextContent("Auditoria");
  });
});
