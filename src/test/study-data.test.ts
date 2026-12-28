import { describe, expect, it } from "vitest";
import {
  filterQuestions,
  buildSchedule,
  validDriveUrl,
  questions,
  subjectKnowledge,
  roleQuestionSubjects,
} from "@/lib/study-data";
describe("Questões por cargo e assunto", () => {
  it("filtra exclusivamente pelo cargo e assunto escolhidos", () => {
    const filtered = filterQuestions("analista", "Direito Tributário");
    expect(filtered.length).toBeGreaterThan(3);
    expect(
      filtered.every(
        (q) => q.subject === "Direito Tributário e Previdenciário" && q.roles.includes("analista"),
      ),
    ).toBe(true);
    expect(filterQuestions("analista", "Auditoria")).toHaveLength(0);
    expect(filterQuestions("auditor", "Auditoria").length).toBeGreaterThan(3);
  });
  it("todas as respostas apontam a uma alternativa válida e têm comentários", () => {
    for (const q of questions) {
      expect(q.options[q.answer]).toBeTruthy();
      expect(q.explanation.length).toBeGreaterThan(30);
    }
  });
});
describe("Conhecimentos gerais e específicos", () => {
  it("oferece as disciplinas oficiais do Edital nº 1/2026 por cargo e área", () => {
    expect(roleQuestionSubjects("analista", "gerais")).toEqual([
      "Língua Portuguesa",
      "Língua Inglesa",
      "Raciocínio Lógico-Matemático e Estatística",
      "Direito Constitucional",
      "Direito Administrativo",
      "Administração Geral e Pública e Finanças Públicas",
      "Fluência em Dados",
    ]);
    expect(roleQuestionSubjects("analista", "especificos")).toEqual([
      "Contabilidade Geral",
      "Direito Tributário e Previdenciário",
      "Legislação Tributária",
      "Legislação Aduaneira",
    ]);
    expect(roleQuestionSubjects("auditor", "gerais")).toEqual([
      "Língua Portuguesa",
      "Língua Inglesa",
      "Raciocínio Lógico-Matemático e Estatística",
      "Direito Constitucional",
      "Direito Administrativo",
      "Economia e Finanças Públicas",
      "Administração Geral e Pública",
      "Fluência em Dados",
    ]);
    expect(roleQuestionSubjects("auditor", "especificos")).toEqual([
      "Contabilidade Geral e Avançada",
      "Auditoria",
      "Direito Tributário",
      "Direito Previdenciário",
      "Legislação Tributária",
      "Comércio Internacional",
      "Legislação Aduaneira",
    ]);
    expect(
      filterQuestions("analista", "Direito Tributário e Previdenciário").length,
    ).toBeGreaterThan(0);
    expect(filterQuestions("auditor", "Contabilidade Geral e Avançada").length).toBeGreaterThan(0);
    expect(filterQuestions("analista", "Fluência em Dados").length).toBeGreaterThan(0);
  });
  it("oferece questões comentadas em toda disciplina dos dois cargos", () => {
    for (const role of ["analista", "auditor"] as const) {
      for (const area of ["gerais", "especificos"] as const) {
        for (const subject of roleQuestionSubjects(role, area)) {
          const available = filterQuestions(role, subject, area);
          expect(available.length, `${role}: ${subject}`).toBeGreaterThanOrEqual(4);
          expect(available.every((q) => q.subject === subject && q.explanation.length > 30)).toBe(
            true,
          );
        }
      }
    }
  });
  it("inclui previdência e administração na disciplina combinada do analista", () => {
    expect(
      filterQuestions("analista", "Direito Tributário e Previdenciário", "especificos").some(
        (q) => q.id === "pv1",
      ),
    ).toBe(true);
    const combined = filterQuestions(
      "analista",
      "Administração Geral e Pública e Finanças Públicas",
      "gerais",
    );
    expect(combined.some((q) => q.id === "ag1")).toBe(true);
    expect(combined.some((q) => q.id === "ef5")).toBe(true);
    expect(
      filterQuestions("auditor", "Administração Geral e Pública", "gerais").some(
        (q) => q.id === "ef5",
      ),
    ).toBe(false);
  });
  it("separa as áreas sem misturar disciplinas e respeita o cargo", () => {
    const general = filterQuestions("auditor", "todos", "gerais");
    const specific = filterQuestions("auditor", "todos", "especificos");
    expect(general.some((q) => q.subject === "Língua Portuguesa")).toBe(true);
    expect(general.some((q) => q.subject === "Raciocínio Lógico-Matemático e Estatística")).toBe(
      true,
    );
    expect(general.every((q) => subjectKnowledge(q.subject) === "gerais")).toBe(true);
    expect(specific.some((q) => q.subject === "Direito Tributário")).toBe(true);
    expect(specific.some((q) => q.subject === "Contabilidade Geral e Avançada")).toBe(true);
    expect(specific.some((q) => q.subject === "Auditoria")).toBe(true);
    expect(specific.every((q) => subjectKnowledge(q.subject) === "especificos")).toBe(true);
    expect(
      filterQuestions("analista", "todos", "especificos").some((q) => q.subject === "Auditoria"),
    ).toBe(false);
    expect(filterQuestions("auditor", "Auditoria", "gerais")).toEqual([]);
  });
  it("amplia cada disciplina com questões únicas e comentários", () => {
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
    expect(new Set(questions.map((q) => q.text)).size).toBe(questions.length);
    for (const subject of new Set(questions.map((q) => q.subject))) {
      expect(questions.filter((q) => q.subject === subject).length).toBeGreaterThan(3);
    }
  });
});
describe("Cronograma por cargo", () => {
  it("respeita dias escolhidos, horas por dia e duração", () => {
    const schedule = buildSchedule("analista", {
      start: "2026-12-28",
      weeks: 2,
      hours: 2,
      days: [1, 3],
    });
    expect(schedule).toHaveLength(8);
    expect(schedule[0]?.date).toBe("2026-12-28");
    expect(schedule[2]?.date).toBe("2026-12-30");
    expect(schedule.every((s) => s.minutes === 60)).toBe(true);
    expect(schedule.some((s) => s.subject === "Auditoria")).toBe(false);
  });
  it("inclui auditoria somente no plano de Auditor-Fiscal", () => {
    const schedule = buildSchedule("auditor", {
      start: "2026-12-28",
      weeks: 1,
      hours: 2,
      days: [1, 2, 3, 4, 5],
    });
    expect(schedule.some((s) => s.subject === "Auditoria")).toBe(true);
  });
  it("não cria sessões sem dias ou data válida", () => {
    expect(
      buildSchedule("analista", { start: "2026-12-28", weeks: 1, hours: 1, days: [] }),
    ).toEqual([]);
    expect(buildSchedule("analista", { start: "invalid", weeks: 1, hours: 1, days: [1] })).toEqual(
      [],
    );
  });
});
describe("Links do Drive", () => {
  it("aceita arquivos e pastas do Google Drive", () => {
    expect(validDriveUrl("https://drive.google.com/file/d/abc/view")).toBe(true);
    expect(validDriveUrl("https://drive.google.com/drive/folders/abc")).toBe(true);
    expect(validDriveUrl("https://drive.google.com/open?id=abc")).toBe(true);
  });
  it("rejeita sites externos, links vazios e protocolos inseguros", () => {
    for (const url of [
      "",
      "javascript:alert(1)",
      "https://drive.google.com.evil.com/file/d/abc",
      "http://drive.google.com/file/d/abc",
      "https://example.com",
    ])
      expect(validDriveUrl(url)).toBe(false);
  });
});
