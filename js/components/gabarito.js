// js/components/gabarito.js – Cartão-Resposta em Matriz Óptica
var ComponentesGabarito = {
  gerarGabarito: function (totalQuestoes, questoes, preencherGabarito) {
    var maxAlts = 0;
    questoes.forEach(function (q) {
      if (q.tipo === "multipla" && q.alternativas) {
        maxAlts = Math.max(maxAlts, q.alternativas.length);
      }
    });

    maxAlts = Math.max(maxAlts, 4);
    maxAlts = Math.min(maxAlts, 6);

    var html = "";
    html +=
      "<style>" +
      ".gabarito-cartao { border: 2px solid #000; padding: 12px; margin-top: 25px; background: #fff; page-break-inside: avoid; break-inside: avoid; }" +
      ".gabarito-cartao-titulo { font-weight: bold; font-size: 11px; text-transform: uppercase; margin-bottom: 8px; letter-spacing: 1px; border-bottom: 2.5px solid #000; padding-bottom: 4px; text-align: center; }" +
      ".gabarito-cartao-tabela { width: 100%; border-collapse: collapse; margin: 0; }" +
      ".gabarito-cartao-tabela th, .gabarito-cartao-tabela td { border: 1px solid #000; padding: 4px 2px; text-align: center; font-size: 10px; font-family: sans-serif; }" +
      ".gabarito-bubble { display: inline-block; width: 18px; height: 18px; line-height: 16px; border: 1.5px solid #000; border-radius: 50%; font-size: 9px; font-weight: bold; text-align: center; }" +
      ".gabarito-bubble-preenchida { background-color: #000; color: #fff; }" +
      ".gabarito-nulo { color: #cbd5e1; border-color: #cbd5e1; }" +
      "</style>";

    html += '<div class="gabarito-cartao">';
    html +=
      '<div class="gabarito-cartao-titulo">Folha de Respostas (Gabarito Oficial para Leitura Automática)</div>';
    html += '<table class="gabarito-cartao-tabela">';

    html +=
      '<thead><tr><th style="width: 15%; background-color:#f1f5f9;">Alternativa</th>';
    for (var i = 1; i <= totalQuestoes; i++) {
      html += '<th style="background-color:#f1f5f9;">Q' + i + "</th>";
    }
    html += "</tr></thead><tbody>";

    for (var r = 0; r < maxAlts; r++) {
      var letra = String.fromCharCode(65 + r);
      html +=
        '<tr><td style="font-weight:bold; background-color:#f8fafc;">' +
        letra +
        "</td>";
      for (var c = 0; c < totalQuestoes; c++) {
        var q = questoes[c];
        if (q && q.tipo === "multipla") {
          var totalAlts = q.alternativas ? q.alternativas.length : 0;
          if (r < totalAlts) {
            var isCorreta = q.alternativaCorreta === letra;
            // Preenche a bolha somente se "preencherGabarito" estiver habilitado
            var classeBubble =
              isCorreta && preencherGabarito
                ? "gabarito-bubble gabarito-bubble-preenchida"
                : "gabarito-bubble";
            html +=
              '<td><span class="' +
              classeBubble +
              '">' +
              letra +
              "</span></td>";
          } else {
            html +=
              '<td><span class="gabarito-bubble gabarito-nulo">-</span></td>';
          }
        } else {
          html +=
            '<td><span class="gabarito-bubble gabarito-nulo">-</span></td>';
        }
      }
      html += "</tr>";
    }
    html += "</tbody></table></div>";
    return html;
  },
};
