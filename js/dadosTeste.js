// js/dadosTeste.js - Provas modelo para testes do sistema
var DadosTeste = {
  matematica: {
    cabecalho: {
      instituicao: "SENAI - Unidade de Uberaba",
      logo: "assets/img/logo-senai.png",
      curso: "Matemática Instrumental",
      professor: "Prof. Dr. Ricardo Silva",
      cidade: "Uberaba",
      data: "2026-07-02",
      valor: "10,0 Pontos",
      instrucoes:
        "1. Leia atentamente as questões antes de responder.\n2. É proibido o uso de calculadoras programáveis.\n3. Preencha o gabarito oficial a caneta preta ou azul.",
    },
    questoes: [
      {
        tipo: "multipla",
        enunciado:
          "Determine os pontos de máximo da função quadrática apresentada a seguir, considerando o domínio nos números reais:",
        formula: "f(x) = -2x² + 12x - 10",
        tabela: "",
        imagem: "",
        alternativas: [
          "x = 3, y = 8",
          "x = 2, y = 6",
          "x = 3, y = 10",
          "x = 4, y = 8",
          "x = 1, y = 0",
        ],
        alternativaCorreta: "A",
      },
      {
        tipo: "multipla",
        enunciado:
          "Com base na tabela de custos de produção de peças usinadas abaixo, determine qual mês apresentou o maior custo variável médio por peça:",
        formula: "",
        tabela:
          "Mês | Peças Usinadas | Custo Variável Total\nJaneiro | 150 unidades | R$ 450,00\nFevereiro | 200 unidades | R$ 560,00\nMarço | 120 unidades | R$ 384,00\nAbril | 180 unidades | R$ 504,00",
        imagem: "",
        alternativas: ["Janeiro", "Fevereiro", "Março", "Abril"],
        alternativaCorreta: "C",
      },
      {
        tipo: "multipla",
        enunciado:
          "Calcule a hipotenusa de um triângulo retângulo cujos catetos medem, respectivamente, 6 cm e 8 cm, utilizando o Teorema de Pitágoras:",
        formula: "a² = b² + c²",
        tabela: "",
        imagem: "",
        alternativas: ["10 cm", "12 cm", "14 cm", "15 cm", "16 cm"],
        alternativaCorreta: "A",
      },
      {
        tipo: "multipla",
        enunciado:
          "Analise a equação e determine o valor da incógnita x que satisfaz a igualdade linear:",
        formula: "5x - 8 = 3x + 12",
        tabela: "",
        imagem: "",
        alternativas: ["x = 5", "x = 8", "x = 10", "x = 12"],
        alternativaCorreta: "C",
      },
      {
        tipo: "multipla",
        enunciado:
          "Selecione a opção que apresenta a correta simplificação da expressão algébrica:",
        formula: "(x + 3)(x - 3) + 9",
        tabela: "",
        imagem: "",
        alternativas: ["x² - 18", "x²", "x² + 9", "x² + 18", "x - 9"],
        alternativaCorreta: "B",
      },
      {
        tipo: "multipla",
        enunciado:
          "Considerando a progressão aritmética (PA) de razão r = 4, onde o primeiro termo é a1 = 3, calcule o décimo termo:",
        formula: "an = a1 + (n - 1) * r",
        tabela: "",
        imagem: "",
        alternativas: ["35", "39", "41", "43", "45"],
        alternativaCorreta: "B",
      },
    ],
  },
  eletricidade: {
    cabecalho: {
      instituicao: "SENAI - Departamento de Metalmecânica",
      logo: "assets/img/logo-senai.png",
      curso: "Eletricidade Industrial Básica",
      professor: "Instrutor Marcos Aurelio",
      cidade: "Uberaba",
      data: "2026-07-02",
      valor: "8,0 Pontos",
      instrucoes:
        "1. Desligue os celulares durante a realização da prova.\n2. Justifique as questões discursivas de forma técnica e objetiva.\n3. Utilize a constante de resistividade fornecida na tabela.",
    },
    questoes: [
      {
        tipo: "multipla",
        enunciado:
          "Um motor elétrico trifásico consome uma corrente elétrica de 15 amperes sob uma tensão de 220 volts. Sabendo que o fator de potência (cosseno de fi) é de 0,85, determine a potência ativa aproximada consumida por este motor:",
        formula: "P = √3 * V * I * cos(φ)",
        tabela: "",
        imagem: "",
        alternativas: ["3.450 W", "4.150 W", "4.850 W", "5.200 W"],
        alternativaCorreta: "C",
      },
      {
        tipo: "dissertativa",
        enunciado:
          "Explique de forma detalhada o princípio de funcionamento de um disjuntor termomagnético e como ele protege um circuito elétrico contra sobrecarga e curto-circuito:",
        formula: "",
        tabela: "",
        imagem: "",
        linhasResposta: 5,
      },
      {
        tipo: "multipla",
        enunciado:
          "Com base na tabela de resistividade de materiais abaixo a 20°C, calcule a resistência elétrica de um fio de cobre de 50 metros de comprimento e seção transversal de 2,5 mm²:",
        formula: "R = ρ * (L / A)",
        tabela:
          "Material | Resistividade (ρ) em Ω·m\nCobre | 1,72 * 10^-8\nAlumínio | 2,82 * 10^-8\nFerro | 10,0 * 10^-8",
        imagem: "",
        alternativas: ["0,28 Ω", "0,34 Ω", "0,42 Ω", "0,56 Ω"],
        alternativaCorreta: "B",
      },
      {
        tipo: "dissertativa",
        enunciado:
          "Quais são as principais regras de segurança exigidas pela norma regulamentadora NR-10 para trabalhos realizados em instalações elétricas energizadas?",
        formula: "",
        tabela: "",
        imagem: "",
        linhasResposta: 3,
      },
      {
        tipo: "multipla",
        enunciado:
          "Qual o valor do resistor comercial necessário para limitar a corrente em um LED de alto brilho de 2V para 20mA, alimentado por uma fonte estável de 12V?",
        formula: "R = (V_fonte - V_led) / I",
        tabela: "",
        imagem: "",
        alternativas: ["330 Ω", "470 Ω", "500 Ω", "560 Ω", "1k Ω"],
        alternativaCorreta: "C",
      },
    ],
  },
  redacao: {
    cabecalho: {
      instituicao: "SENAI - Núcleo de Gestão e Comunicação",
      logo: "assets/img/logo-senai.png",
      curso: "Comunicação Escrita e Redação Técnica",
      professor: "Profª. Marina Alvarenga",
      cidade: "Uberaba",
      data: "2026-07-02",
      valor: "10,0 Pontos",
      instrucoes:
        "1. Responda à caneta esferográfica de tinta azul ou preta.\n2. Rasuras na redação anularão o respectivo parágrafo.\n3. Atente-se à concordância e coesão gramatical.",
    },
    questoes: [
      {
        tipo: "dissertativa",
        enunciado:
          "Escreva um parágrafo argumentativo sobre a importância do uso de normas técnicas da ABNT na elaboração de relatórios industriais e de manutenção de equipamentos:",
        formula: "",
        tabela: "",
        imagem: "",
        linhasResposta: 8,
      },
      {
        tipo: "dissertativa",
        enunciado:
          "Diferencie, com exemplos práticos aplicados ao ambiente corporativo, a linguagem formal da linguagem informal na redação de e-mails para clientes:",
        formula: "",
        tabela: "",
        imagem: "",
        linhasResposta: 5,
      },
      {
        tipo: "dissertativa",
        enunciado:
          "Elabore um texto explicativo abordando os impactos causados por uma comunicação ineficaz ou falha na transmissão de ordens de serviço entre diferentes turnos de trabalho:",
        formula: "",
        tabela: "",
        imagem: "",
        linhasResposta: 10,
      },
      {
        tipo: "dissertativa",
        enunciado:
          "Redija uma proposta de redação técnica (resumo de relatório) apresentando uma solução para a redução do consumo de materiais descartáveis e desperdício de papel de escritório na empresa:",
        formula: "",
        tabela: "",
        imagem: "",
        linhasResposta: 15,
      },
    ],
  },
};
