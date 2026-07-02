// js/provaGrande.js - Banco de Dados de Stress Test Auto-Registrável
(function () {
  var superProva = {
    cabecalho: {
      instituicao: "SENAI - Centro de Tecnologia e Inovação",
      logo: "assets/img/logo-senai.png",
      curso: "Técnico em Eletromecânica Aplicada",
      professor: "Banca Examinadora de Engenharia",
      cidade: "Uberaba",
      data: "2026-07-02",
      valor: "100,0 Pontos (Avaliação Geral)",
      instrucoes:
        "1. Leia atentamente todas as 10 questões deste caderno de prova.\n2. É permitido apenas o uso de calculadora científica não-programável.\n3. Preencha o cartão de respostas ao final de forma legível e sem rasuras.\n4. Questões dissertativas devem ser respondidas de forma concisa e com caneta esferográfica preta.",
    },
    questoes: [
      {
        tipo: "multipla",
        enunciado:
          "Calcule o rendimento termodinâmico máximo teórico (Ciclo de Carnot) para uma máquina térmica industrial operando entre as temperaturas absolutas fornecidas a seguir:",
        formula: "η = 1 - (T_fria / T_quente)",
        tabela: "",
        imagem: "",
        alternativas: ["η = 35%", "η = 42%", "η = 48%", "η = 55%", "η = 60%"],
        alternativaCorreta: "C",
      },
      {
        tipo: "multipla",
        enunciado:
          "Com base na tabela de estados lógicos das entradas analógicas e digitais do CLP (Controlador Lógico Programável) abaixo, determine qual bloco de segurança operacional está atualmente ativo:",
        formula: "",
        tabela:
          "Porta | Endereço CLP | Estado do Sinal | Função operacional\nI1 | %I0.0 | 1 (Alto) | Botão Emergência Pressionado\nI2 | %I0.1 | 0 (Baixo) | Cortina de Luz Bloqueada\nI3 | %I0.2 | 1 (Alto) | Trava de Segurança Fechada",
        imagem: "",
        alternativas: [
          "Apenas parada de emergência ativa",
          "Cortina de luz bloqueada e trava de segurança fechada",
          "CLP em modo de falha total de comunicação de dados",
          "Todas as entradas em nível lógico estável",
        ],
        alternativaCorreta: "B",
      },
      {
        tipo: "multipla",
        enunciado:
          "Analise o diagrama do circuito de ponte de Wheatstone apresentado abaixo e determine o valor da resistência Rx para que o circuito permaneça em equilíbrio estrito de corrente:",
        formula: "Rx = (R2 * R3) / R1",
        tabela: "",
        // Imagem vetorial SVG embutida diretamente para teste limpo e sem falha de links externos
        imagem:
          "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='100' viewBox='0 0 200 100'><rect width='200' height='100' fill='%23f1f5f9' stroke='%23cbd5e1' stroke-width='2'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='10' fill='%23475569'>Circuito Ponte Wheatstone (Esquema)</text></svg>",
        alternativas: ["Rx = 120 Ω", "Rx = 150 Ω", "Rx = 180 Ω", "Rx = 220 Ω"],
        alternativaCorreta: "A",
      },
      {
        tipo: "multipla",
        enunciado:
          "Determine a tensão de cisalhamento máxima atuante em um eixo cilíndrico sujeito a um torque torcional constante de T = 150 Nm, utilizando a tabela de propriedades mecânicas de materiais do projeto:",
        formula: "τ_max = (T * r) / J",
        tabela:
          "Material | Módulo G (GPa) | Tensão Limite (MPa)\nAço 1020 | 80 GPa | 250 MPa\nAço 4140 | 83 GPa | 415 MPa\nAlumínio | 26 GPa | 110 MPa",
        imagem: "",
        alternativas: ["τ = 45 MPa", "τ = 52 MPa", "τ = 68 MPa", "τ = 75 MPa"],
        alternativaCorreta: "C",
      },
      {
        tipo: "multipla",
        enunciado:
          "Estime a perda de carga contínua por atrito viscoso ao longo de uma tubulação metálica de escoamento turbulento com base nos parâmetros cinemáticos descritos a seguir:",
        formula: "h_f = f * (L / D) * (v² / 2g)",
        tabela: "",
        imagem: "",
        alternativas: [
          "h_f = 1,2 m",
          "h_f = 1,8 m",
          "h_f = 2,4 m",
          "h_f = 3,1 m",
        ],
        alternativaCorreta: "B",
      },
      {
        tipo: "multipla",
        enunciado:
          "Analise a matriz de priorização de manutenção centrada em confiabilidade (RCM) de ativos mecânicos descrita na tabela e selecione o equipamento com maior criticidade de risco (RPN):",
        formula: "",
        tabela:
          "Ativo de Produção | Frequência de Falhas | Impacto Produtivo | Índice RPN\nCompressor C1 | Média | Altíssimo | 120\nBomba B3 | Alta | Baixo | 40\nCaldeira K2 | Baixa | Crítico | 150",
        imagem: "",
        alternativas: [
          "Compressor C1",
          "Bomba B3",
          "Caldeira K2",
          "Todos possuem criticidade uniforme de risco",
        ],
        alternativaCorreta: "C",
      },
      {
        tipo: "multipla",
        enunciado:
          "Calcule a tensão de saída Vo em um circuito amplificador operacional inversor alimentado por uma tensão analógica de entrada Vi de 1,5V com ganho de malha fechada ativo:",
        formula: "Vo = - (R_f / R_in) * Vi",
        tabela: "",
        imagem: "",
        alternativas: [
          "Vo = -3,0 V",
          "Vo = -4,5 V",
          "Vo = -6,0 V",
          "Vo = -7,5 V",
        ],
        alternativaCorreta: "B",
      },
      {
        tipo: "multipla",
        enunciado:
          "Determine o estado de equilíbrio estequiométrico para a queima completa de gás hidrocarboneto (C3H8) sob as condições ideais ilustradas na reação química de combustão:",
        formula: "C3H8 + 5 O2 -> 3 CO2 + 4 H2O",
        imagem:
          "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='100' viewBox='0 0 200 100'><rect width='200' height='100' fill='%23f1f5f9' stroke='%23cbd5e1' stroke-width='2'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='10' fill='%23475569'>C3H8 + Reagentes gasosos</text></svg>",
        tabela: "",
        alternativas: [
          "1,5 mols de CO2",
          "3,0 mols de CO2",
          "4,5 mols de CO2",
          "6,0 mols de CO2",
        ],
        alternativaCorreta: "B",
      },
      {
        tipo: "dissertativa",
        enunciado:
          "Descreva detalhadamente o método de calibração por padrão rastreável de um sensor de pressão de diafragma capacitivo utilizado em malhas HART industriais:",
        formula: "",
        tabela: "",
        imagem: "",
        linhasResposta: 5,
      },
      {
        tipo: "dissertativa",
        enunciado:
          "Aponte as principais diferenças de imunidade eletromagnética e arquitetura física de comunicação de pacotes de dados entre os barramentos industriais Modbus RTU (RS-485) e Profibus DP:",
        formula: "",
        tabela: "",
        imagem: "",
        linhasResposta: 5,
      },
    ],
  };

  // Registra a prova no banco global de mocks de teste
  if (window.DadosTeste) {
    window.DadosTeste.provaGrande = superProva;
  } else {
    window.DadosTeste = { provaGrande: superProva };
  }

  // Manipula dinamicamente a UI para adicionar a opção de teste sem quebrar códigos anteriores
  document.addEventListener("DOMContentLoaded", function () {
    var select = document.getElementById("mock-selector");
    if (select) {
      // Evita duplicações em re-renderizações acidentais
      var optExists = false;
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === "provaGrande") {
          optExists = true;
          break;
        }
      }
      if (!optExists) {
        var opt = document.createElement("option");
        opt.value = "provaGrande";
        opt.innerHTML =
          "🔥 SUPER TESTE DE STRESS (10 Questões - Fórmulas, Tabelas, Imagens e Pautas)";
        select.appendChild(opt);
      }
    }
  });
})();
