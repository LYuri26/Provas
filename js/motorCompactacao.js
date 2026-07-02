// motorCompactacao.js – Estimativa de ocupação de páginas com escala adaptativa e duas colunas
var MotorCompactacao = function (state) {
  this.state = state;
};

MotorCompactacao.prototype.estimarOcupacao = function () {
  var prova = this.state.prova;
  var alturaUtilPorPagina = 265; // mm utilizáveis em A4 com margens de 10mm

  // Altura fixa estimada para cabeçalho institucional + bloco do aluno (~50mm)
  var alturaFixo = 50;
  var alturaQuestoes = 0;

  prova.questoes.forEach(function (q) {
    if (q.tipo === "multipla") {
      alturaQuestoes += this._alturaQuestaoMultipla(q, 10); // Calculado com base fixa de 10px
    } else if (q.tipo === "dissertativa") {
      alturaQuestoes += this._alturaQuestaoDissertativa(q, 10); // Calculado com base fixa de 10px
    }
  }, this);

  // Como o layout é em duas colunas, a altura total das questões é dividida por 2
  var alturaQuestoesDuasColunas = Math.ceil(alturaQuestoes / 2);

  // Altura do gabarito oficial (~35mm)
  var alturaGabarito = prova.questoes.length > 0 ? 35 : 0;

  var alturaTotalEstimada =
    alturaFixo + alturaQuestoesDuasColunas + alturaGabarito;

  var numPaginas = Math.ceil(alturaTotalEstimada / alturaUtilPorPagina) || 1;
  var paginas = [];
  for (var i = 0; i < numPaginas; i++) {
    var restante = alturaTotalEstimada - i * alturaUtilPorPagina;
    var ocupacao = Math.min(100, (restante / alturaUtilPorPagina) * 100);
    paginas.push({
      numero: i + 1,
      ocupacaoPercentual: Math.max(0, Math.round(ocupacao)),
    });
  }

  return {
    totalPaginas: numPaginas,
    paginas: paginas,
    escalaFont: 10,
    escalaLineHeight: 1.3,
    escalaLinhaPautada: 1.6,
    compactada: true, // Sempre ativa no modo econômico permanente de duas colunas
  };
};

MotorCompactacao.prototype._alturaQuestaoMultipla = function (q, fontScale) {
  var mmPorLinha = fontScale * 0.43;
  var linhasEnunciado = Math.ceil(q.enunciado.length / 90) * mmPorLinha;
  var alturaAlternativas = q.alternativas
    ? q.alternativas.length * mmPorLinha
    : 0;
  var alturaImagem = q.imagem ? 30 : 0;
  var alturaTabela = q.tabela
    ? q.tabela.split("\n").length * (fontScale * 0.57) + 12
    : 0;
  var alturaFormula = q.formula ? 15 : 0;
  return (
    linhasEnunciado +
    alturaAlternativas +
    alturaImagem +
    alturaTabela +
    alturaFormula
  );
};

MotorCompactacao.prototype._alturaQuestaoDissertativa = function (
  q,
  fontScale,
) {
  var mmPorLinha = fontScale * 0.43;
  var linhasEnunciado = Math.ceil(q.enunciado.length / 90) * mmPorLinha;
  var alturaPauta = fontScale * 0.57;
  var linhasResposta = (q.linhasResposta || 5) * alturaPauta;
  var alturaImagem = q.imagem ? 30 : 0;
  var alturaTabela = q.tabela
    ? q.tabela.split("\n").length * (fontScale * 0.57) + 12
    : 0;
  var alturaFormula = q.formula ? 15 : 0;
  return (
    linhasEnunciado +
    linhasResposta +
    alturaImagem +
    alturaTabela +
    alturaFormula
  );
};
