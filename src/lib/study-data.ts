import { expandedQuestions } from "./question-expansion";
import { noticeQuestions } from "./notice-questions";
import { extraQuestions } from "./question-bank-extra";
export type Role = "analista" | "auditor";
export const roleNames: Record<Role, string> = {
  analista: "Analista-Tributário",
  auditor: "Auditor-Fiscal",
};
export const subjects = [
  "Língua Portuguesa",
  "Raciocínio Lógico",
  "Direito Constitucional",
  "Direito Administrativo",
  "Direito Tributário",
  "Contabilidade Geral",
  "Auditoria",
];
export type Question = {
  id: string;
  subject: string;
  roles: Role[];
  text: string;
  options: string[];
  answer: number;
  explanation: string;
};
const both: Role[] = ["analista", "auditor"];
export const questions: Question[] = [
  {
    id: "pt1",
    subject: subjects[0]!,
    roles: both,
    text: "Assinale a alternativa em que o emprego da crase está correto.",
    options: [
      "O servidor entregou o documento à uma colega.",
      "A equipe começou à analisar o processo.",
      "O relatório foi encaminhado à diretora.",
      "O atendimento ocorre de segunda à sexta.",
    ],
    answer: 2,
    explanation:
      "O verbo encaminhar exige a preposição “a”, e o substantivo feminino “diretora” admite o artigo “a”. A fusão é indicada por “à”. Não há crase antes de artigo indefinido, verbo ou na expressão “de segunda a sexta”.",
  },
  {
    id: "pt2",
    subject: subjects[0]!,
    roles: both,
    text: "Qual frase apresenta concordância verbal de acordo com a norma-padrão?",
    options: [
      "Fazem dois anos que o edital foi publicado.",
      "Houveram muitas inscrições.",
      "Existem documentos pendentes de análise.",
      "Deve haverem novas oportunidades.",
    ],
    answer: 2,
    explanation:
      "O verbo existir é pessoal e concorda com “documentos”. Fazer indicando tempo e haver no sentido de existir são impessoais e ficam no singular, inclusive em locuções verbais.",
  },
  {
    id: "pt3",
    subject: subjects[0]!,
    roles: both,
    text: "Em “Embora o prazo fosse curto, a equipe concluiu o trabalho”, a oração iniciada por “embora” expressa:",
    options: ["Causa.", "Concessão.", "Consequência.", "Finalidade."],
    answer: 1,
    explanation:
      "“Embora” introduz uma concessão: um fato que poderia dificultar a ação, mas não impede sua realização.",
  },
  {
    id: "rl1",
    subject: subjects[1]!,
    roles: both,
    text: "A negação lógica de “Todos os relatórios foram revisados” é:",
    options: [
      "Nenhum relatório foi revisado.",
      "Todos os relatórios não foram revisados.",
      "Pelo menos um relatório não foi revisado.",
      "Pelo menos um relatório foi revisado.",
    ],
    answer: 2,
    explanation:
      "A negação de uma afirmação universal (“todos”) é uma afirmação existencial: basta que pelo menos um relatório não tenha sido revisado.",
  },
  {
    id: "rl2",
    subject: subjects[1]!,
    roles: both,
    text: "Um produto de R$ 200 recebeu desconto de 10% e, em seguida, aumento de 10% sobre o preço com desconto. Qual é o preço final?",
    options: ["R$ 180.", "R$ 198.", "R$ 200.", "R$ 202."],
    answer: 1,
    explanation:
      "Após o desconto: 200 × 0,90 = 180. O aumento incide sobre 180: 180 × 1,10 = 198. Percentuais sucessivos não se somam quando as bases são diferentes.",
  },
  {
    id: "rl3",
    subject: subjects[1]!,
    roles: both,
    text: "A sequência 3, 7, 11, 15, … é uma progressão aritmética. Qual é seu décimo termo?",
    options: ["35.", "39.", "43.", "47."],
    answer: 1,
    explanation: "O termo geral é aₙ = a₁ + (n − 1)r. Assim, a₁₀ = 3 + 9 × 4 = 39.",
  },
  {
    id: "dc1",
    subject: subjects[2]!,
    roles: both,
    text: "Segundo o art. 37 da Constituição Federal, quais princípios expressos regem a administração pública?",
    options: [
      "Legalidade, impessoalidade, moralidade, publicidade e eficiência.",
      "Legalidade, pessoalidade, moralidade, sigilo e eficiência.",
      "Autonomia, informalidade, publicidade, hierarquia e eficiência.",
      "Legalidade, oportunidade, conveniência, sigilo e moralidade.",
    ],
    answer: 0,
    explanation:
      "O caput do art. 37 prevê os cinco princípios expressos: legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE).",
  },
  {
    id: "dc2",
    subject: subjects[2]!,
    roles: both,
    text: "A Constituição Federal de 1988 pode ser classificada, quanto à estabilidade, como:",
    options: ["Flexível.", "Rígida.", "Imutável.", "Não escrita."],
    answer: 1,
    explanation:
      "É rígida porque sua alteração exige procedimento mais dificultoso que o empregado para aprovar leis ordinárias. Isso não significa que seja imutável.",
  },
  {
    id: "dc3",
    subject: subjects[2]!,
    roles: both,
    text: "De acordo com o art. 5º da Constituição, a casa é asilo inviolável. Durante o dia, é permitido nela ingressar sem consentimento do morador:",
    options: [
      "Por mera conveniência administrativa.",
      "Mediante determinação judicial.",
      "A pedido de qualquer vizinho.",
      "Apenas para realizar cadastro fiscal, sem ordem judicial.",
    ],
    answer: 1,
    explanation:
      "O art. 5º, XI, admite ingresso por determinação judicial durante o dia. Flagrante delito, desastre ou prestação de socorro são outras exceções constitucionais, que não estão limitadas ao período diurno.",
  },
  {
    id: "da1",
    subject: subjects[3]!,
    roles: both,
    text: "A administração verifica que um ato foi praticado com ilegalidade. A medida adequada, como regra, é:",
    options: [
      "Revogá-lo por conveniência.",
      "Anulá-lo.",
      "Mantê-lo sempre.",
      "Transformá-lo automaticamente em lei.",
    ],
    answer: 1,
    explanation:
      "A anulação decorre de ilegalidade; a revogação decorre de conveniência e oportunidade em atos válidos. Há limites e hipóteses legais de convalidação, mas não manutenção automática de ato ilegal.",
  },
  {
    id: "da2",
    subject: subjects[3]!,
    roles: both,
    text: "O poder de polícia administrativa caracteriza-se pela:",
    options: [
      "Aplicação exclusiva de penas criminais.",
      "Restrição ou condicionamento de direitos individuais em benefício do interesse público.",
      "Criação de leis pelo servidor.",
      "Ausência de limites legais.",
    ],
    answer: 1,
    explanation:
      "O poder de polícia limita ou condiciona o exercício de direitos, atividades e uso de bens para proteger o interesse coletivo, sempre nos limites da lei.",
  },
  {
    id: "da3",
    subject: subjects[3]!,
    roles: both,
    text: "Qual entidade da administração indireta possui personalidade jurídica de direito público?",
    options: [
      "Empresa pública.",
      "Sociedade de economia mista.",
      "Autarquia.",
      "Empresa privada contratada.",
    ],
    answer: 2,
    explanation:
      "As autarquias são pessoas jurídicas de direito público criadas por lei específica. Empresas públicas e sociedades de economia mista têm personalidade de direito privado.",
  },
  {
    id: "dt1",
    subject: subjects[4]!,
    roles: both,
    text: "Segundo o Código Tributário Nacional, tributo é uma prestação pecuniária compulsória que:",
    options: [
      "Constitui sanção de ato ilícito.",
      "Não constitui sanção de ato ilícito.",
      "Pode ser instituída sem lei.",
      "É cobrada por atividade administrativa discricionária.",
    ],
    answer: 1,
    explanation:
      "O art. 3º do CTN define tributo como prestação pecuniária compulsória, instituída em lei, que não constitui sanção de ato ilícito e é cobrada mediante atividade administrativa plenamente vinculada.",
  },
  {
    id: "dt2",
    subject: subjects[4]!,
    roles: both,
    text: "Qual das seguintes hipóteses suspende a exigibilidade do crédito tributário, conforme o CTN?",
    options: ["Pagamento.", "Compensação.", "Moratória.", "Remissão."],
    answer: 2,
    explanation:
      "A moratória é hipótese de suspensão da exigibilidade prevista no art. 151 do CTN. Pagamento, compensação e remissão são hipóteses de extinção do crédito tributário (art. 156).",
  },
  {
    id: "dt3",
    subject: subjects[4]!,
    roles: both,
    text: "A obrigação tributária principal tem por objeto:",
    options: [
      "Apenas a entrega de declarações.",
      "O pagamento de tributo ou penalidade pecuniária.",
      "Somente a emissão de notas fiscais.",
      "A fiscalização de outros contribuintes.",
    ],
    answer: 1,
    explanation:
      "Nos termos do art. 113, § 1º, do CTN, a obrigação principal surge com o fato gerador e tem por objeto o pagamento de tributo ou penalidade pecuniária.",
  },
  {
    id: "cg1",
    subject: subjects[5]!,
    roles: both,
    text: "Uma entidade possui ativos de R$ 150.000 e passivos de R$ 90.000. Seu patrimônio líquido é:",
    options: ["R$ 240.000.", "R$ 150.000.", "R$ 90.000.", "R$ 60.000."],
    answer: 3,
    explanation:
      "Pela equação patrimonial, Ativo = Passivo + Patrimônio Líquido. Logo, PL = 150.000 − 90.000 = 60.000.",
  },
  {
    id: "cg2",
    subject: subjects[5]!,
    roles: both,
    text: "Uma compra de equipamento à vista, sem outros efeitos, provoca:",
    options: [
      "Aumento do patrimônio líquido.",
      "Redução do patrimônio líquido.",
      "Troca entre contas do ativo, sem alterar seu total.",
      "Aumento simultâneo do passivo e da receita.",
    ],
    answer: 2,
    explanation:
      "Há aumento de imobilizado e redução de caixa pelo mesmo valor. É um fato permutativo entre elementos do ativo, sem alterar o patrimônio líquido.",
  },
  {
    id: "cg3",
    subject: subjects[5]!,
    roles: both,
    text: "Pelo regime de competência, uma receita deve ser reconhecida:",
    options: [
      "Apenas no recebimento do dinheiro.",
      "Quando satisfeitos os critérios de reconhecimento, independentemente do recebimento.",
      "Somente no encerramento anual.",
      "Sempre antes da prestação do serviço.",
    ],
    answer: 1,
    explanation:
      "O regime de competência reconhece os efeitos das transações no período em que ocorrem, observados os critérios aplicáveis, e não apenas quando há entrada ou saída de caixa.",
  },
  {
    id: "au1",
    subject: subjects[6]!,
    roles: ["auditor"],
    text: "O objetivo da auditoria independente das demonstrações contábeis é obter:",
    options: [
      "Garantia absoluta da inexistência de fraude.",
      "Segurança razoável de que as demonstrações estão livres de distorção relevante.",
      "Eliminação de todos os riscos empresariais.",
      "Substituição integral dos controles internos.",
    ],
    answer: 1,
    explanation:
      "A NBC TA 200 prevê obtenção de segurança razoável, um nível elevado, mas não absoluto, de segurança sobre a ausência de distorções relevantes por fraude ou erro.",
  },
  {
    id: "au2",
    subject: subjects[6]!,
    roles: ["auditor"],
    text: "Em auditoria, a suficiência da evidência refere-se à sua:",
    options: [
      "Quantidade.",
      "Qualidade.",
      "Origem exclusivamente externa.",
      "Apresentação exclusivamente escrita.",
    ],
    answer: 0,
    explanation:
      "Suficiência é a medida da quantidade de evidência. Adequação se relaciona à qualidade, abrangendo relevância e confiabilidade (NBC TA 500).",
  },
  {
    id: "au3",
    subject: subjects[6]!,
    roles: ["auditor"],
    text: "A responsabilidade primária pela prevenção e detecção de fraude em uma entidade é:",
    options: [
      "Exclusivamente do auditor independente.",
      "Da administração e dos responsáveis pela governança.",
      "Do fornecedor do sistema contábil.",
      "Apenas dos clientes da entidade.",
    ],
    answer: 1,
    explanation:
      "A NBC TA 240 atribui à administração e aos responsáveis pela governança a responsabilidade primária pela prevenção e detecção de fraude. O auditor tem responsabilidades próprias na obtenção de segurança razoável.",
  },
  ...expandedQuestions,
  ...noticeQuestions,
  ...extraQuestions,
];
export type Knowledge = "gerais" | "especificos";
// Edital nº 1/2026 – RFB, 18/12/2026, item 9.6.4 (páginas 21–22).
export const questionNotice = {
  title: "Edital nº 1/2026 – RFB, de 18/12/2026",
  url: "https://conhecimento.fgv.br/sites/default/files/concursos/rfb_concuro_edital_2026_minuta_rev_mw_17_12_26-1-1_0.pdf",
};
const basicSubjects = [
  "Língua Portuguesa",
  "Língua Inglesa",
  "Raciocínio Lógico-Matemático e Estatística",
  "Direito Constitucional",
  "Direito Administrativo",
];
export const noticeSubjects: Record<Role, Record<Knowledge, string[]>> = {
  auditor: {
    gerais: [
      ...basicSubjects,
      "Economia e Finanças Públicas",
      "Administração Geral e Pública",
      "Fluência em Dados",
    ],
    especificos: [
      "Contabilidade Geral e Avançada",
      "Auditoria",
      "Direito Tributário",
      "Direito Previdenciário",
      "Legislação Tributária",
      "Comércio Internacional",
      "Legislação Aduaneira",
    ],
  },
  analista: {
    gerais: [
      ...basicSubjects,
      "Administração Geral e Pública e Finanças Públicas",
      "Fluência em Dados",
    ],
    especificos: [
      "Contabilidade Geral",
      "Direito Tributário e Previdenciário",
      "Legislação Tributária",
      "Legislação Aduaneira",
    ],
  },
};
export function roleQuestionSubjects(role: Role, knowledge: Knowledge) {
  return noticeSubjects[role][knowledge];
}
function questionSubject(subject: string, role: Role) {
  if (subject === "Raciocínio Lógico") return "Raciocínio Lógico-Matemático e Estatística";
  if (role === "analista" && ["Direito Tributário", "Direito Previdenciário"].includes(subject))
    return "Direito Tributário e Previdenciário";
  if (
    role === "analista" &&
    ["Administração Geral e Pública", "Economia e Finanças Públicas"].includes(subject)
  )
    return "Administração Geral e Pública e Finanças Públicas";
  if (role === "auditor" && subject === "Contabilidade Geral")
    return "Contabilidade Geral e Avançada";
  return subject;
}
export function subjectKnowledge(subject: string): Knowledge {
  return [...noticeSubjects.auditor.especificos, ...noticeSubjects.analista.especificos].includes(
    subject,
  )
    ? "especificos"
    : "gerais";
}
export function filterQuestions(role: Role, subject = "todos", knowledge?: Knowledge) {
  return questions
    .map((q) => ({ ...q, subject: questionSubject(q.subject, role) }))
    .filter(
      (q) =>
        q.roles.includes(role) &&
        (subject === "todos" || q.subject === questionSubject(subject, role)) &&
        (!knowledge || subjectKnowledge(q.subject) === knowledge),
    );
}
export function roleSubjects(role: Role) {
  return subjects.filter((s) => questions.some((q) => q.subject === s && q.roles.includes(role)));
}
export type Plan = { days: number[]; hours: number; start: string; weeks: number };
export type Session = { id: string; date: string; subject: string; minutes: number; kind: string };
export function buildSchedule(role: Role, plan: Plan): Session[] {
  const available = roleSubjects(role);
  const result: Session[] = [];
  const start = new Date(`${plan.start}T12:00:00`);
  if (Number.isNaN(start.getTime())) return [];
  let index = 0;
  const count = Math.min(12, Math.max(1, plan.weeks)) * 7;
  for (let offset = 0; offset < count; offset++) {
    const date = new Date(start);
    date.setDate(start.getDate() + offset);
    if (!plan.days.includes(date.getDay())) continue;
    const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const slots = plan.hours >= 2 ? 2 : 1;
    for (let slot = 0; slot < slots; slot++) {
      const subject = available[index % available.length]!;
      result.push({
        id: `${role}-${dateKey}-${slot}-${subject}`,
        date: dateKey,
        subject,
        minutes: Math.round((plan.hours * 60) / slots),
        kind: index % 3 === 2 ? "Questões e revisão" : "Teoria e exercícios",
      });
      index++;
    }
  }
  return result;
}
export function validDriveUrl(value: string) {
  try {
    const u = new URL(value);
    return (
      u.protocol === "https:" &&
      u.hostname === "drive.google.com" &&
      (/^\/file\/d\/[^/]+/.test(u.pathname) ||
        /^\/drive\/(?:u\/\d+\/)?folders\/[^/]+/.test(u.pathname) ||
        (u.pathname === "/open" && Boolean(u.searchParams.get("id"))))
    );
  } catch {
    return false;
  }
}
export function metadata(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Receita Federal 2027` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Receita Federal 2027` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
