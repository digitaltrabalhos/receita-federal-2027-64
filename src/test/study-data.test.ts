import { describe, expect, it } from "vitest";
import { filterQuestions, buildSchedule, validDriveUrl, questions } from "@/lib/study-data";
describe("Questões por cargo e assunto", () => {
  it("filtra exclusivamente pelo cargo e assunto escolhidos", () => {
    const filtered = filterQuestions("analista", "Direito Tributário");
    expect(filtered).toHaveLength(3);
    expect(
      filtered.every((q) => q.subject === "Direito Tributário" && q.roles.includes("analista")),
    ).toBe(true);
    expect(filterQuestions("analista", "Auditoria")).toHaveLength(0);
    expect(filterQuestions("auditor", "Auditoria")).toHaveLength(3);
  });
  it("todas as respostas apontam a uma alternativa válida e têm comentários", () => {
    for (const q of questions) {
      expect(q.options[q.answer]).toBeTruthy();
      expect(q.explanation.length).toBeGreaterThan(30);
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
