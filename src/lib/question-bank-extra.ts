import type { Question } from "./study-data";

const both: ("analista" | "auditor")[] = ["analista", "auditor"];
const extraQuestions: Question[] = [
  {
    id: "pt10", subject: "Língua Portuguesa", roles: both,
    text: "No período “Embora houvesse divergências, o parecer foi aprovado”, a oração destacada expressa:",
    options: ["Condição.", "Concessão.", "Causa.", "Proporção."], answer: 1,
    explanation: "A conjunção “embora” introduz oração subordinada adverbial concessiva. Ela apresenta uma circunstância contrária à expectativa, mas que não impede a aprovação do parecer."
  },
  {
    id: "pt11", subject: "Língua Portuguesa", roles: [...both],
    text: "Assinale a alternativa em que a regência verbal está de acordo com a norma-padrão:",
    options: ["O servidor aspirava o cargo de chefia.", "A equipe obedeceu ao regulamento.", "O auditor preferiu mais revisar do que arquivar.", "O relatório implicou em novas despesas."], answer: 1,
    explanation: "No sentido de cumprir, obedecer é transitivo indireto e exige a preposição “a”: obedecer ao regulamento. Aspirar, no sentido de desejar, também exige preposição; preferir não admite “mais” nessa construção."
  },
  {
    id: "rl10", subject: "Raciocínio Lógico", roles: [...both],
    text: "Se a proposição p é verdadeira e a proposição q é falsa, o valor lógico de “p ou q” é:",
    options: ["Verdadeiro.", "Falso.", "Indeterminado.", "Contraditório."], answer: 0,
    explanation: "A disjunção inclusiva “p ou q” é verdadeira quando ao menos uma das proposições é verdadeira. Como p é verdadeira, a disjunção é verdadeira, independentemente do valor de q."
  },
  {
    id: "dc10", subject: "Direito Constitucional", roles: [...both],
    text: "Nos termos da Constituição Federal, a casa é asilo inviolável do indivíduo. Sem consentimento do morador, nela se pode entrar:",
    options: ["A qualquer hora, por decisão administrativa.", "Durante a noite, para cumprimento de ordem judicial.", "Em caso de flagrante delito, a qualquer hora.", "Somente com autorização do Poder Legislativo."], answer: 2,
    explanation: "O art. 5º, XI, da Constituição admite ingresso sem consentimento em caso de flagrante delito, desastre ou para prestar socorro, a qualquer hora; por determinação judicial, durante o dia."
  },
  {
    id: "dc11", subject: "Direito Constitucional", roles: [...both],
    text: "O controle concentrado de constitucionalidade, em âmbito federal, tem como parâmetro principal:",
    options: ["Qualquer lei municipal.", "A Constituição Federal.", "Regulamentos administrativos.", "Tratados privados."], answer: 1,
    explanation: "No controle concentrado perante o STF, a Constituição Federal funciona como parâmetro de controle. A ação e a legitimidade dependem das hipóteses previstas na própria Constituição."
  },
  {
    id: "da10", subject: "Direito Administrativo", roles: [...both],
    text: "A anulação de um ato administrativo ocorre quando:",
    options: ["O ato é válido, mas deixou de ser conveniente.", "Há vício de legalidade.", "A administração deseja substituir qualquer decisão válida.", "O ato produz efeitos há mais de um ano."], answer: 1,
    explanation: "A anulação decorre de ilegalidade e pode ser realizada pela Administração, no exercício da autotutela, ou pelo Judiciário quando provocado. A revogação, por sua vez, incide sobre ato válido por razões de mérito."
  },
  {
    id: "da11", subject: "Direito Administrativo", roles: [...both],
    text: "A responsabilidade civil objetiva do Estado, prevista no art. 37, § 6º, da Constituição, exige em regra:",
    options: ["Dolo do agente público.", "Dano e nexo causal com a atuação estatal.", "Condenação criminal prévia.", "Prova de culpa da vítima em todos os casos."], answer: 1,
    explanation: "A regra constitucional é a responsabilidade objetiva das pessoas jurídicas de direito público e das prestadoras de serviço público pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o regresso em caso de dolo ou culpa."
  },
  {
    id: "dt10", subject: "Direito Tributário", roles: [...both],
    text: "De acordo com o CTN, a competência tributária é:",
    options: ["Delegável por contrato entre entes.", "Irrenunciável e indelegável, ressalvadas as funções de arrecadar ou fiscalizar.", "Transferida automaticamente com a capacidade ativa.", "Exercida livremente por qualquer ente federativo."], answer: 1,
    explanation: "A competência tributária é atribuída constitucionalmente e não pode ser delegada. O art. 7º do CTN admite atribuir a outra pessoa jurídica de direito público funções de arrecadação, fiscalização ou execução administrativa."
  },
  {
    id: "dt11", subject: "Direito Tributário", roles: [...both],
    text: "A taxa pode ser instituída em razão:",
    options: ["Da valorização imobiliária decorrente de obra pública.", "Do exercício regular do poder de polícia ou da utilização de serviço público específico e divisível.", "Da renda anual de qualquer pessoa, sem critério.", "Da propriedade de veículo automotor."], answer: 1,
    explanation: "O art. 145, II, da Constituição autoriza taxas pelo exercício do poder de polícia ou pela utilização efetiva ou potencial de serviços públicos específicos e divisíveis, prestados ao contribuinte ou postos à sua disposição."
  },
  {
    id: "cg10", subject: "Contabilidade Geral", roles: [...both],
    text: "A aquisição de mercadorias para revenda a prazo, no momento do reconhecimento inicial, provoca:",
    options: ["Aumento do estoque e aumento do passivo.", "Redução do ativo e aumento da receita.", "Aumento imediato do patrimônio líquido.", "Redução simultânea do estoque e do passivo."], answer: 0,
    explanation: "A compra a prazo reconhece o estoque no ativo e a obrigação com o fornecedor no passivo. Desconsiderados tributos recuperáveis e outros efeitos, o fato não gera receita nem altera imediatamente o patrimônio líquido."
  },
  {
    id: "cg11", subject: "Contabilidade Geral", roles: [...both],
    text: "A depreciação de um equipamento utilizado na atividade, quando reconhecida no período, representa:",
    options: ["Aumento do valor contábil do ativo.", "Despesa do período e redução do valor contábil líquido do imobilizado.", "Entrada de caixa.", "Extinção automática do passivo."], answer: 1,
    explanation: "A depreciação aloca sistematicamente o valor depreciável ao longo da vida útil. O reconhecimento usual envolve despesa de depreciação e depreciação acumulada, reduzindo o valor contábil líquido do ativo."
  },
  {
    id: "au10", subject: "Auditoria", roles: ["auditor"],
    text: "O procedimento de auditoria que consiste em acompanhar a execução de um processo ou controle por outra pessoa é denominado:",
    options: ["Indagação.", "Observação.", "Confirmação externa.", "Recálculo."], answer: 1,
    explanation: "Observação consiste em examinar processo ou procedimento executado por outros, como acompanhar a contagem física de estoques. A evidência é limitada ao momento observado e pode ser complementada por outros procedimentos."
  },
  {
    id: "au11", subject: "Auditoria", roles: ["auditor"],
    text: "A amostragem de auditoria permite ao auditor:",
    options: ["Examinar 100% dos itens obrigatoriamente.", "Obter base razoável para conclusões sobre a população a partir de menos que 100% dos itens.", "Eliminar todo risco de amostragem.", "Dispensar a definição de população e objetivo do teste."], answer: 1,
    explanation: "A amostragem aplica procedimentos a menos de 100% dos itens relevantes, de modo que todas as unidades tenham chance de seleção. Há risco de amostragem, que precisa ser considerado na avaliação dos resultados."
  }
];

export { extraQuestions };
