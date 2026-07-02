// js/components/questaoMultiplaEscolha.js – Renderizador de Múltipla Escolha
var ComponenteQuestaoMultiplaEscolha = {
  renderizarPreview: function (q, i) {
    var qHtml = `<div class="questao">`; // Removido mb-4 para ser controlado pelo CSS de BFC
    qHtml += `<p><strong>${i + 1}.</strong> ${Utils.sanitizar(q.enunciado)}</p>`;

    // Verifica e renderiza fórmulas se presentes
    if (q.formula) {
      qHtml += `<div class="formula-container py-1 px-3 bg-light border-start border-3 border-dark my-2 font-monospace" style="font-size: 0.9rem;">
                ${Utils.sanitizar(q.formula)}
            </div>`;
    }

    // Verifica e renderiza tabelas estruturadas se presentes
    if (q.tabela) {
      qHtml += Utils.converterTabela(q.tabela);
    }

    // Renderiza imagem se anexada
    if (q.imagem) {
      qHtml += `<img src="${q.imagem}" style="max-width:100%; height:auto;" class="d-block my-2 rounded border">`;
    }

    // Renderiza as alternativas
    qHtml += '<ol type="A" class="ps-3 mt-1 mb-0">';
    if (q.alternativas) {
      q.alternativas.forEach(function (alt) {
        qHtml += `<li class="mb-1">${Utils.sanitizar(alt)}</li>`;
      });
    }
    qHtml += "</ol></div>"; // Removida a tag <hr> física daqui
    return qHtml;
  },
};
