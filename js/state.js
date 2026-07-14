// state.js – Gerenciamento de estado global (prova)
var State = function () {
  // Captura e formata a data atual (padrão ISO para inputs date HTML5)
  var hoje = new Date();
  var dia = String(hoje.getDate()).padStart(2, "0");
  var mes = String(hoje.getMonth() + 1).padStart(2, "0");
  var ano = hoje.getFullYear();
  var dataAutomatica = ano + "-" + mes + "-" + dia;

  this.prova = {
    cabecalho: {
      instituicao: "SENAI",
      logo: "assets/img/logo-senai.png",
      curso: "",
      professor: "",
      cidade: "",
      data: dataAutomatica, // Seta a data do dia corrente automaticamente
      valor: "",
      instrucoes:
        "Verifique se sua prova contém todas as questões descritas.\nPreencha o cartão de respostas de forma legível e sem rasuras.\nUtilize apenas caneta esferográfica azul ou preta.",
    },
    layout: {
      orientacao: "portrait", // "portrait" | "landscape"
      tamanhoFonte: "normal", // "normal" | "pequena" | "ultra"
      margem: "compacta", // "normal" (12mm) | "compacta" (8mm) | "ultra" (5mm)
    },
    questoes: [],
    aluno: { nome: "" },
    gabarito: [],
  };
  this.observers = [];
};

State.prototype.adicionarQuestao = function (questao) {
  this.prova.questoes.push(questao);
  this.gerarGabaritoAutomatico();
  this.notificar();
};

State.prototype.removerQuestao = function (indice) {
  this.prova.questoes.splice(indice, 1);
  this.gerarGabaritoAutomatico();
  this.notificar();
};

State.prototype.atualizarCabecalho = function (dados) {
  Object.assign(this.prova.cabecalho, dados);
  this.notificar();
};

State.prototype.gerarGabaritoAutomatico = function () {
  var novoGabarito = [];
  this.prova.questoes.forEach(function (q) {
    if (q.tipo === "multipla" && q.alternativaCorreta) {
      novoGabarito.push(q.alternativaCorreta);
    } else {
      novoGabarito.push(null);
    }
  });
  this.prova.gabarito = novoGabarito;
};

State.prototype.onChange = function (callback) {
  this.observers.push(callback);
};

State.prototype.notificar = function () {
  var self = this;
  this.observers.forEach(function (cb) {
    cb(self.prova);
  });
};
