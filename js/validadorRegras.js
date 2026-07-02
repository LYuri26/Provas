// validadorRegras.js – Regras pedagógicas e de economia de papel
var Validador = function (state) {
  this.state = state;
};

Validador.prototype.podeAdicionarDissertativa = function () {
  var total = this.state.prova.questoes.length;
  return total < 5;
};

Validador.prototype.validarAdicaoQuestao = function (tipo) {
  if (tipo === "dissertativa" && !this.podeAdicionarDissertativa()) {
    return {
      permitido: false,
      mensagem:
        "Limite de papel atingido: com 5 ou mais questões cadastras, apenas perguntas de múltipla escolha são permitidas.",
    };
  }
  return { permitido: true };
};
