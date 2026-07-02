// utils.js – Funções utilitárias
var Utils = {
  sanitizar: function (str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  },
  debounce: function (fn, delay) {
    var timer;
    return function () {
      var context = this,
        args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(context, args);
      }, delay);
    };
  },
  // Algoritmo Fisher-Yates para embaralhamento não destrutivo
  embaralhar: function (array) {
    var copy = array.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  },
  // Converte dados tabulados em formato simples para tabelas HTML acadêmicas
  converterTabela: function (textoTabela) {
    if (!textoTabela || textoTabela.trim() === "") return "";
    var linhas = textoTabela.trim().split("\n");
    var html =
      '<div class="table-responsive my-2"><table class="table table-bordered table-sm custom-prova-table">';
    linhas.forEach(function (linha, index) {
      var colunas = linha.split("|");
      html += "<tr>";
      colunas.forEach(function (col) {
        var tag = index === 0 ? "th" : "td";
        html +=
          "<" +
          tag +
          ' style="border: 1px solid #000; padding: 4px 8px;">' +
          Utils.sanitizar(col.trim()) +
          "</" +
          tag +
          ">";
      });
      html += "</tr>";
    });
    html += "</table></div>";
    return html;
  },
};
