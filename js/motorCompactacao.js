// motorCompactacao.js – Estimativa de ocupação de páginas com escala adaptativa e duas colunas
var MotorCompactacao = function (state) {
  this.state = state;
};

MotorCompactacao.prototype.estimarOcupacao = function () {
  var prova = this.state.prova;
  var alturaUtilPorPagina = 265; // mm utilizáveis em A4 com margens de 10mm

  // Definição dos níveis de compactação progressiva (da máxima legibilidade à máxima economia)
  var niveis = [
    {
      level: 0,
      name: "Padrão",
      fontScalePrint: 10.0,
      fontScaleEditor: 11.0,
      lineHeight: 1.35,
      linhaPautada: 1.6,
      imageScale: 100, // 100% da largura da coluna
      questaoSpacing: 14, // Margem inferior em px
      questaoPadding: 10  // Padding inferior em px
    },
    {
      level: 1,
      name: "Compactação Leve",
      fontScalePrint: 9.5,
      fontScaleEditor: 10.5,
      lineHeight: 1.25,
      linhaPautada: 1.45,
      imageScale: 80,
      questaoSpacing: 10,
      questaoPadding: 6
    },
    {
      level: 2,
      name: "Compactação Média",
      fontScalePrint: 9.0,
      fontScaleEditor: 10.0,
      lineHeight: 1.2,
      linhaPautada: 1.35,
      imageScale: 65,
      questaoSpacing: 8,
      questaoPadding: 4
    },
    {
      level: 3,
      name: "Compactação Máxima",
      fontScalePrint: 8.5, // Limite mínimo confortável para leitura impressa
      fontScaleEditor: 9.2,
      lineHeight: 1.15,
      linhaPautada: 1.25,
      imageScale: 50,
      questaoSpacing: 6,
      questaoPadding: 2
    }
  ];

  // Executa a estimativa de altura para cada um dos níveis de compactação
  var resultados = niveis.map(function (nivel) {
    var altTotal = this._calcularAlturaTotal(prova, nivel);
    var numPaginas = Math.ceil(altTotal / alturaUtilPorPagina) || 1;
    return {
      params: nivel,
      alturaTotal: altTotal,
      totalPaginas: numPaginas
    };
  }, this);

  // Seleção inteligente do nível:
  // Queremos gastar o menor número de páginas físicas.
  var pMin = resultados[3].totalPaginas; // O nível 3 (máximo) dita o menor número de páginas possíveis
  var pStandard = resultados[0].totalPaginas; // Nível padrão sem compactação

  var indexEscolhido = 0; // Por padrão, tentamos usar o Padrão (Sem compactação)

  if (pMin < pStandard) {
    // Se a compactação realmente poupar espaço a ponto de reduzir o número de páginas,
    // buscamos o primeiro nível (do mais leve para o mais agressivo) que atinge essa mesma quantidade de páginas reduzida.
    for (var i = 0; i < resultados.length; i++) {
      if (resultados[i].totalPaginas === pMin) {
        indexEscolhido = i;
        break;
      }
    }
  } else {
    // Se comprimir não poupar nenhuma página de papel, mantemos o tamanho original/padrão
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
    compactada: indexEscolhido > 0
  };
};

// Calcula a altura acumulada da prova baseado nos parâmetros de escala fornecidos
MotorCompactacao.prototype._calcularAlturaTotal = function (prova, params) {
  var alturaFixo = 50; // Estimativa para cabeçalho institucional + bloco de identificação do aluno
  var alturaQuestoes = 0;

  prova.questoes.forEach(function (q) {
    alturaQuestoes += this._calcularAlturaQuestao(q, params);
  }, this);

  // Layout de duas colunas: dividimos o total acumulado das questões por 2
  var alturaQuestoesDuasColunas = Math.ceil(alturaQuestoes / 2);

  // Adiciona a altura estimada do gabarito oficial (~35mm)
  var alturaGabarito = prova.questoes.length > 0 ? 35 : 0;

  return alturaFixo + alturaQuestoesDuasColunas + alturaGabarito;
};

// Medição aproximada de altura de cada questão física em milímetros
MotorCompactacao.prototype._calcularAlturaQuestao = function (q, params) {
  var fontScale = params.fontScalePrint;
  var mmPorLinha = fontScale * 0.43 * params.lineHeight;

  // Por estarmos usando duas colunas, a largura de cada linha é menor (~45 caracteres)
  var caracteresPorLinha = 45;
  var linhasEnunciado = Math.ceil(q.enunciado.length / caracteresPorLinha) * mmPorLinha;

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
  var alturaImagem = q.imagem ? (30 * (params.imageScale / 100)) : 0;

  var alturaTabela = q.tabela
    ? q.tabela.split("\n").length * (fontScale * 0.57 * params.lineHeight) + 12
    : 0;

  var alturaFormula = q.formula ? (10 * params.lineHeight) : 0;

  // Conversão de pixels de margem do CSS para milímetros (multiplicador de 0.264)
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