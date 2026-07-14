// motorCompactacao.js – Estimativa de ocupação de páginas com escala adaptativa e colunas dinâmicas
var MotorCompactacao = function (state) {
  this.state = state;
};

MotorCompactacao.prototype.estimarOcupacao = function () {
  var prova = this.state.prova;
  var layout = prova.layout || {
    orientacao: "portrait",
    tamanhoFonte: "normal",
    margem: "compacta",
  };

  // Definição dos valores físicos das margens em milímetros (mm)
  var marginValue = 8; // Padrão 'compacta'
  if (layout.margem === "normal") {
    marginValue = 12;
  } else if (layout.margem === "ultra") {
    marginValue = 5;
  }

  // Dimensões do papel A4 (297mm x 210mm) de acordo com a orientação
  var alturaTotalPapel = layout.orientacao === "landscape" ? 210 : 297;
  var alturaUtilPorPagina = alturaTotalPapel - marginValue * 2;

  // Definição dinâmica do número de colunas do layout
  var colunas = layout.orientacao === "landscape" ? 3 : 2;

  // Ajuste do deslocamento (shift) de escala com base na preferência do usuário
  var fontShift = 0;
  if (layout.tamanhoFonte === "pequena") {
    fontShift = -1.0; // Reduz 1pt da base
  } else if (layout.tamanhoFonte === "ultra") {
    fontShift = -2.0; // Reduz 2pt da base (máxima economia)
  }

  // Níveis de compactação progressiva (aplicados a partir da base escolhida)
  var niveis = [
    {
      level: 0,
      name: "Padrão",
      fontScalePrint: Math.max(5.5, 10.0 + fontShift),
      fontScaleEditor: Math.max(6.5, 11.0 + fontShift),
      lineHeight: 1.3,
      linhaPautada: 1.5,
      imageScale: 100,
      questaoSpacing: 12,
      questaoPadding: 8,
    },
    {
      level: 1,
      name: "Compactação Leve",
      fontScalePrint: Math.max(5.5, 9.5 + fontShift),
      fontScaleEditor: Math.max(6.5, 10.5 + fontShift),
      lineHeight: 1.25,
      linhaPautada: 1.4,
      imageScale: 80,
      questaoSpacing: 9,
      questaoPadding: 5,
    },
    {
      level: 2,
      name: "Compactação Média",
      fontScalePrint: Math.max(5.0, 9.0 + fontShift),
      fontScaleEditor: Math.max(6.0, 10.0 + fontShift),
      lineHeight: 1.18,
      linhaPautada: 1.3,
      imageScale: 65,
      questaoSpacing: 7,
      questaoPadding: 3,
    },
    {
      level: 3,
      name: "Compactação Máxima",
      fontScalePrint: Math.max(4.5, 8.5 + fontShift), // Limite inferior de segurança para leitura impressa
      fontScaleEditor: Math.max(5.5, 9.2 + fontShift),
      lineHeight: 1.12,
      linhaPautada: 1.2,
      imageScale: 50,
      questaoSpacing: 5,
      questaoPadding: 1,
    },
  ];

  // Executa a estimativa de altura para cada um dos níveis de compactação
  var resultados = niveis.map(function (nivel) {
    var altTotal = this._calcularAlturaTotal(prova, nivel, colunas);
    var numPaginas = Math.ceil(altTotal / alturaUtilPorPagina) || 1;
    return {
      params: nivel,
      alturaTotal: altTotal,
      totalPaginas: numPaginas,
    };
  }, this);

  // Seleção inteligente do nível baseado na menor quantidade de páginas físicas geradas
  var pMin = resultados[3].totalPaginas;
  var pStandard = resultados[0].totalPaginas;
  var indexEscolhido = 0;

  if (pMin < pStandard) {
    for (var i = 0; i < resultados.length; i++) {
      if (resultados[i].totalPaginas === pMin) {
        indexEscolhido = i;
        break;
      }
    }
  } else {
    indexEscolhido = 0;
  }

  var escolhido = resultados[indexEscolhido];

  // Monta a distribuição de ocupação estimada por página física
  var paginas = [];
  for (var i = 0; i < escolhido.totalPaginas; i++) {
    var restante = escolhido.alturaTotal - i * alturaUtilPorPagina;
    var ocupacao = Math.min(100, (restante / alturaUtilPorPagina) * 100);
    paginas.push({
      numero: i + 1,
      ocupacaoPercentual: Math.max(0, Math.round(ocupacao)),
    });
  }

  return {
    totalPaginas: escolhido.totalPaginas,
    paginas: paginas,
    escalaFontPrint: escolhido.params.fontScalePrint,
    escalaFontEditor: escolhido.params.fontScaleEditor,
    escalaLineHeight: escolhido.params.lineHeight,
    escalaLinhaPautada: escolhido.params.linhaPautada,
    escalaImage: escolhido.params.imageScale,
    questaoSpacing: escolhido.params.questaoSpacing,
    questaoPadding: escolhido.params.questaoPadding,
    levelName: escolhido.params.name,
    levelIndex: indexEscolhido,
    compactada: indexEscolhido > 0,
    colunas: colunas,
    margemValue: marginValue,
  };
};

// Calcula a altura acumulada da prova baseado nos parâmetros de escala fornecidos
MotorCompactacao.prototype._calcularAlturaTotal = function (
  prova,
  params,
  colunas,
) {
  var alturaFixo = 45; // Estimativa reduzida para cabeçalho institucional + bloco de identificação
  var alturaQuestoes = 0;

  prova.questoes.forEach(function (q) {
    alturaQuestoes += this._calcularAlturaQuestao(q, params, colunas);
  }, this);

  // Distribuição equilibrada em colunas (2 para retrato, 3 para paisagem)
  var alturaQuestoesColunas = Math.ceil(alturaQuestoes / colunas);

  // Adiciona a altura estimada do gabarito oficial (~30mm)
  var alturaGabarito = prova.questoes.length > 0 ? 30 : 0;

  return alturaFixo + alturaQuestoesColunas + alturaGabarito;
};

// Medição aproximada de altura de cada questão física em milímetros
MotorCompactacao.prototype._calcularAlturaQuestao = function (
  q,
  params,
  colunas,
) {
  var fontScale = params.fontScalePrint;
  var mmPorLinha = fontScale * 0.43 * params.lineHeight;

  // A largura útil de cada linha é menor em layouts com mais colunas
  var caracteresPorLinha = colunas === 3 ? 32 : 45;
  var linhasEnunciado =
    Math.ceil(q.enunciado.length / caracteresPorLinha) * mmPorLinha;

  var alturaExtras = 0;

  if (q.tipo === "multipla") {
    var linhasAlts = 0;
    if (q.alternativas) {
      q.alternativas.forEach(function (alt) {
        linhasAlts += Math.ceil(alt.length / caracteresPorLinha);
      });
    }
    alturaExtras = linhasAlts * mmPorLinha;
  } else if (q.tipo === "dissertativa") {
    var alturaPauta = fontScale * 0.57 * params.linhaPautada;
    alturaExtras = (q.linhasResposta || 5) * alturaPauta;
  }

  // Reduz a altura estimada da imagem de acordo com a porcentagem da escala
  var alturaImagem = q.imagem ? 25 * (params.imageScale / 100) : 0;

  var alturaTabela = q.tabela
    ? q.tabela.split("\n").length * (fontScale * 0.57 * params.lineHeight) + 10
    : 0;

  var alturaFormula = q.formula ? 8 * params.lineHeight : 0;

  // Conversão de pixels de margem do CSS para milímetros
  var spacingMm = params.questaoSpacing * 0.264;

  return (
    linhasEnunciado +
    alturaExtras +
    alturaImagem +
    alturaTabela +
    alturaFormula +
    spacingMm
  );
};
