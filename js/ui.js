// ui.js – Renderização da interface (editor e preview)
var UI = function (state) {
  this.state = state;
  this.state.onChange(this.atualizarPreview.bind(this));
};

UI.prototype.renderizarEditor = function () {
  var app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
        <div class="row">
            <div class="col-md-6 border-end p-4">
                <h2>Editor de Prova</h2>
                ${ComponenteCabecalho.renderizarFormulario(this.state.prova.cabecalho)}
                <hr>
                
                <!-- Painel de Configurações de Versão de Prova (Ecológica e Acadêmica) -->
                <div class="card mb-3 p-3 border-secondary-subtle shadow-sm bg-white">
                    <h5 class="card-title font-weight-bold" style="font-size: 1.05rem;">Configurações de Versão</h5>
                    <div class="form-check form-switch mb-2">
                        <input class="form-check-input" type="checkbox" id="opt-embaralhar-questoes">
                        <label class="form-check-label" for="opt-embaralhar-questoes">Embaralhar Questões</label>
                    </div>
                    <div class="form-check form-switch mb-2">
                        <input class="form-check-input" type="checkbox" id="opt-embaralhar-alternativas">
                        <label class="form-check-label" for="opt-embaralhar-alternativas">Embaralhar Alternativas</label>
                    </div>

                </div>
                
                <hr>
                <div id="lista-questoes"></div>
                <button id="btn-adicionar-questao" class="btn btn-primary mt-3">+ Adicionar Questão</button>
                <div id="mensagem-validacao" class="text-danger mt-2"></div>
                <hr>
                <button id="btn-imprimir" class="btn btn-success">Imprimir / PDF</button>
                <div id="estimativa-paginas" class="mt-3"></div>
            </div>
            <div class="col-md-6 p-4 bg-light">
                <h2>Pré-visualização</h2>
                <div id="preview" class="prova-preview"></div>
            </div>
        </div>
        <div id="modal-questao" class="modal fade" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content" id="modal-conteudo"></div>
            </div>
        </div>
    `;

  var self = this;

  var btnAddQuestao = document.getElementById("btn-adicionar-questao");
  if (btnAddQuestao) {
    btnAddQuestao.addEventListener(
      "click",
      this.abrirModalNovaQuestao.bind(this),
    );
  }

  var btnImprimir = document.getElementById("btn-imprimir");
  if (btnImprimir) {
    btnImprimir.addEventListener("click", function () {
      self.imprimirProvas();
    });
  }

  var optQuestoes = document.getElementById("opt-embaralhar-questoes");
  if (optQuestoes) {
    optQuestoes.addEventListener("change", this.atualizarPreview.bind(this));
  }

  var optAlternativas = document.getElementById("opt-embaralhar-alternativas");
  if (optAlternativas) {
    optAlternativas.addEventListener(
      "change",
      this.atualizarPreview.bind(this),
    );
  }

  var optGabarito = document.getElementById("opt-preencher-gabarito");
  if (optGabarito) {
    optGabarito.addEventListener("change", this.atualizarPreview.bind(this));
  }

  var btnSalvarCabecalho = document.getElementById("btn-salvar-cabecalho");
  if (btnSalvarCabecalho) {
    btnSalvarCabecalho.addEventListener("click", function () {
      var instEl = document.getElementById("cab-instituicao");
      var logoEl = document.getElementById("cab-logo");
      var cursoEl = document.getElementById("cab-curso");
      var profEl = document.getElementById("cab-professor");
      var cidEl = document.getElementById("cab-cidade");
      var dataEl = document.getElementById("cab-data");
      var valEl = document.getElementById("cab-valor");
      var instsEl = document.getElementById("cab-instrucoes");

      self.state.prova.cabecalho = {
        instituicao: instEl ? instEl.value : "",
        logo: logoEl ? logoEl.value : "",
        curso: cursoEl ? cursoEl.value : "",
        professor: profEl ? profEl.value : "",
        cidade: cidEl ? cidEl.value : "",
        data: dataEl ? dataEl.value : "",
        valor: valEl ? valEl.value : "",
        instrucoes: instsEl ? instsEl.value : "",
      };
      self.state.notificar();
    });
  }

  this.atualizarListaQuestoes();
};

// Rotina Master para geração de Provas Diferenciadas com Gabaritos isolados ao fim
UI.prototype.imprimirProvas = function () {
  var self = this;
  var prova = this.state.prova;
  var cab = prova.cabecalho;

  var optQuestoes = document.getElementById("opt-embaralhar-questoes");
  var optAlternativas = document.getElementById("opt-embaralhar-alternativas");

  var embaralharQuestoes = optQuestoes ? optQuestoes.checked : false;
  var embaralharAlternativas = optAlternativas
    ? optAlternativas.checked
    : false;

  var quantidade = 1;

  if (embaralharQuestoes || embaralharAlternativas) {
    var input = prompt(
      "Deseja gerar quantas versões diferentes (embaralhadas) desta prova?",
      "3",
    );
    if (input === null) return;
    quantidade = parseInt(input) || 1;
    if (quantidade < 1) quantidade = 1;
  }

  var preview = document.getElementById("preview");

  var printHTML = "";
  var gabaritosHTML = `
    <div class="prova-documento-print-wrapper prova-documento" style="page-break-before: always; break-before: page; margin-top: 30px;">
        <h4 style="font-family: Arial, sans-serif; font-weight: bold; font-size: 13px; text-transform: uppercase; border-bottom: 2px solid #000; padding-bottom: 6px; margin-bottom: 20px; text-align: center;">
            Gabaritos Oficiais das Versões (Uso do Instrutor)
        </h4>
  `;

  for (var v = 1; v <= quantidade; v++) {
    var questoesV = JSON.parse(JSON.stringify(prova.questoes));

    if (embaralharAlternativas) {
      questoesV.forEach(function (q) {
        if (
          q.tipo === "multipla" &&
          q.alternativas &&
          q.alternativas.length > 0
        ) {
          var altsMapeadas = q.alternativas.map(function (texto, idx) {
            var letraOriginal = String.fromCharCode(65 + idx);
            return {
              texto: texto,
              ehCorreta: q.alternativaCorreta === letraOriginal,
            };
          });

          altsMapeadas = Utils.embaralhar(altsMapeadas);
          q.alternativas = altsMapeadas.map(function (item) {
            return item.texto;
          });

          var novoIdx = -1;
          for (var aIdx = 0; aIdx < altsMapeadas.length; aIdx++) {
            if (altsMapeadas[aIdx].ehCorreta) {
              novoIdx = aIdx;
              break;
            }
          }
          if (novoIdx !== -1) {
            q.alternativaCorreta = String.fromCharCode(65 + novoIdx);
          }
        }
      });
    }

    if (embaralharQuestoes) {
      questoesV = Utils.embaralhar(questoesV);
    }

    var breakStyle = "page-break-after: always; break-after: page;";

    // CORRIGIDO: Adicionada a classe 'prova-documento' ao lado da classe print-wrapper para ativar os seletores de duas colunas do CSS
    printHTML += `
      <div class="prova-documento-print-wrapper prova-documento" style="position: relative; ${breakStyle} margin-bottom: 40px;">
          <!-- Badge identificador discreto de versão centralizado horizontalmente no topo da folha -->
          <div class="versao-badge" style="position: absolute; top: 0px; left: 50%; transform: translateX(-50%); border: 1.5px solid #000; padding: 2px 8px; font-family: Arial, sans-serif; font-weight: bold; font-size: 9px; background-color: #fff; z-index: 10;">
              VERSÃO: ${v}
          </div>
          
          ${ComponenteCabecalho.renderizarPreview(cab)}
          ${ComponenteIdentificacaoAluno.renderizarPreview()}
          
          <div class="questoes">
              ${questoesV
                .map(function (q, i) {
                  if (q.tipo === "multipla") {
                    return ComponenteQuestaoMultiplaEscolha.renderizarPreview(
                      q,
                      i,
                    );
                  } else {
                    return ComponenteQuestaoDissertativa.renderizarPreview(
                      q,
                      i,
                    );
                  }
                })
                .join("")}
          </div>
          
          <!-- Folha de respostas em branco para o aluno preencher -->
          ${questoesV.length > 0 ? ComponentesGabarito.gerarGabarito(questoesV.length, questoesV, false) : ""}
          <div class="nota text-end mt-3"><strong>Nota:</strong> ________</div>
      </div>
    `;

    if (questoesV.length > 0) {
      gabaritosHTML += `
        <div style="margin-bottom: 25px; page-break-inside: avoid; break-inside: avoid;">
            <h5 style="font-family: Arial, sans-serif; font-size: 11px; margin-bottom: 4px; font-weight: bold; text-transform: uppercase;">
                Gabarito da Versão ${v}
            </h5>
            ${ComponentesGabarito.gerarGabarito(questoesV.length, questoesV, true)}
        </div>
      `;
    }
  }

  gabaritosHTML += `</div>`;

  if (prova.questoes.length > 0) {
    printHTML += gabaritosHTML;
  }

  preview.innerHTML = printHTML;

  setTimeout(function () {
    window.print();
    self.atualizarPreview();
  }, 150);
};

UI.prototype.atualizarListaQuestoes = function () {
  var container = document.getElementById("lista-questoes");
  if (!container) return;
  var questoes = this.state.prova.questoes;
  if (questoes.length === 0) {
    container.innerHTML =
      '<p class="text-muted">Nenhuma questão adicionada.</p>';
    return;
  }
  var html = '<ul class="list-group">';
  var self = this;
  questoes.forEach(function (q, idx) {
    var tipo = q.tipo === "multipla" ? "Múltipla Escolha" : "Dissertativa";
    html += `<li class="list-group-item d-flex justify-content-between align-items-center">
            <span>Q${idx + 1} (${tipo}): ${q.enunciado.substring(0, 50)}...</span>
            <div>
                <button class="btn btn-sm btn-outline-secondary editar-questao" data-index="${idx}">Editar</button>
                <button class="btn btn-sm btn-outline-danger remover-questao" data-index="${idx}">X</button>
            </div>
        </li>`;
  });
  html += "</ul>";
  container.innerHTML = html;

  container.querySelectorAll(".remover-questao").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(this.getAttribute("data-index"));
      self.state.removerQuestao(idx);
      self.atualizarListaQuestoes();
    });
  });
  container.querySelectorAll(".editar-questao").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(this.getAttribute("data-index"));
      self.abrirModalEditarQuestao(idx);
    });
  });
};

UI.prototype.abrirModalNovaQuestao = function () {
  this.renderizarModalQuestao(null);
};

UI.prototype.abrirModalEditarQuestao = function (indice) {
  this.renderizarModalQuestao(indice);
};

UI.prototype.renderizarModalQuestao = function (indice) {
  var questao = indice !== null ? this.state.prova.questoes[indice] : null;
  var modalConteudo = document.getElementById("modal-conteudo");
  if (!modalConteudo) return;
  var self = this;
  var tipoAtual = questao ? questao.tipo : "multipla";
  var enunciado = questao ? questao.enunciado : "";
  var imagem = questao ? questao.imagem || "" : "";
  var formula = questao ? questao.formula || "" : "";
  var tabela = questao ? questao.tabela || "" : "";
  var alternativas =
    questao && questao.alternativas
      ? questao.alternativas
      : ["", "", "", "", ""];
  var qtdAlternativas = alternativas.length;
  var linhasResposta = questao ? questao.linhasResposta || 5 : 5;
  var alternativaCorreta = questao ? questao.alternativaCorreta || "" : "";

  modalConteudo.innerHTML = `
        <div class="modal-header">
            <h5>${indice !== null ? "Editar Questão" : "Nova Questão"}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
            <div class="mb-3">
                <label>Tipo</label>
                <select id="questao-tipo" class="form-select">
                    <option value="multipla" ${tipoAtual === "multipla" ? "selected" : ""}>Múltipla Escolha</option>
                    <option value="dissertativa" ${tipoAtual === "dissertativa" ? "selected" : ""}>Dissertativa</option>
                </select>
                <div id="msg-tipo" class="text-danger"></div>
            </div>
            <div class="mb-3">
                <label>Enunciado</label>
                <textarea class="form-control" id="questao-enunciado" rows="3">${enunciado}</textarea>
            </div>
            <div class="mb-3">
                <label>Fórmulas / Equações (Opcional)</label>
                <input type="text" id="questao-formula" class="form-control" value="${formula}" placeholder="Ex: E = mc² ou f(x) = ax + b">
            </div>
            <div class="mb-3">
                <label>Dados da Tabela (Opcional - Use | para colunas e quebras de linha para linhas)</label>
                <textarea id="questao-tabela" class="form-control" rows="3" placeholder="Coluna A | Coluna B\nDado 1 | Dado 2">${tabela}</textarea>
            </div>
            <div class="mb-3">
                <label>Imagem (URL ou upload)</label>
                <input type="file" id="questao-imagem-file" accept="image/*">
                <input type="hidden" id="questao-imagem-data" value="${imagem}">
                ${imagem ? '<img src="' + imagem + '" style="max-width:200px" class="d-block mt-2">' : ""}
            </div>
            <div id="config-multipla" style="display: ${tipoAtual === "multipla" ? "block" : "none"}">
                <label>Quantidade de alternativas</label>
                <select id="qtd-alternativas" class="form-select w-auto">
                    <option value="2" ${qtdAlternativas === 2 ? "selected" : ""}>2</option>
                    <option value="3" ${qtdAlternativas === 3 ? "selected" : ""}>3</option>
                    <option value="4" ${qtdAlternativas === 4 ? "selected" : ""}>4</option>
                    <option value="5" ${qtdAlternativas === 5 ? "selected" : ""}>5</option>
                    <option value="6" ${qtdAlternativas === 6 ? "selected" : ""}>6</option>
                </select>
                <div id="container-alternativas" class="mt-2"></div>
                <div class="mt-2">
                    <label>Alternativa Correta</label>
                    <select id="alternativa-correta" class="form-select w-auto"></select>
                </div>
            </div>
            <div id="config-dissertativa" style="display: ${tipoAtual === "dissertativa" ? "block" : "none"}">
                <label>Linhas para resposta</label>
                <select id="linhas-resposta" class="form-select w-auto">
                    <option value="3" ${linhasResposta === 3 ? "selected" : ""}>3</option>
                    <option value="5" ${linhasResposta === 5 ? "selected" : ""}>5</option>
                    <option value="8" ${linhasResposta === 8 ? "selected" : ""}>8</option>
                    <option value="10" ${linhasResposta === 10 ? "selected" : ""}>10</option>
                    <option value="15" ${linhasResposta === 15 ? "selected" : ""}>15</option>
                </select>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
            <button id="btn-salvar-questao" class="btn btn-primary">Salvar</button>
        </div>
    `;

  document
    .getElementById("questao-tipo")
    .addEventListener("change", function () {
      var tipo = this.value;
      if (
        tipo === "dissertativa" &&
        !App.validador.podeAdicionarDissertativa()
      ) {
        if (questao && questao.tipo === "dissertativa") {
          // Permite se já era dissertativa anteriormente no salvamento original
        } else {
          alert(
            "Regra de Papel: Com 5 ou mais questões, apenas múltipla escolha é permitida.",
          );
          this.value = "multipla";
          tipo = "multipla";
        }
      }
      document.getElementById("config-multipla").style.display =
        tipo === "multipla" ? "block" : "none";
      document.getElementById("config-dissertativa").style.display =
        tipo === "dissertativa" ? "block" : "none";
      self.validarTipoSelecionado(tipo);
    });

  this.renderizarAlternativas(alternativas);
  this.atualizarSelectCorreta(alternativas, alternativaCorreta);

  document
    .getElementById("qtd-alternativas")
    .addEventListener("change", function () {
      var n = parseInt(this.value);
      var alts = [];
      for (var i = 0; i < n; i++) {
        alts.push(alternativas[i] || "");
      }
      self.renderizarAlternativas(alts);
      self.atualizarSelectCorreta(
        alts,
        document.getElementById("alternativa-correta").value,
      );
    });

  document
    .getElementById("questao-imagem-file")
    .addEventListener("change", function (e) {
      var file = e.target.files[0];
      if (file) {
        OtimizadorImagem.otimizar(file).then(function (dataUrl) {
          document.getElementById("questao-imagem-data").value = dataUrl;
        });
      }
    });

  document
    .getElementById("btn-salvar-questao")
    .addEventListener("click", function () {
      var tipo = document.getElementById("questao-tipo").value;
      var enunciado = document.getElementById("questao-enunciado").value;
      var imagem = document.getElementById("questao-imagem-data").value;
      var formula = document.getElementById("questao-formula").value;
      var tabela = document.getElementById("questao-tabela").value;

      var novaQuestao = {
        tipo: tipo,
        enunciado: enunciado,
        imagem: imagem,
        formula: formula,
        tabela: tabela,
      };
      if (tipo === "multipla") {
        var inputs = document.querySelectorAll("#container-alternativas input");
        var alts = [];
        inputs.forEach(function (inp) {
          alts.push(inp.value);
        });
        novaQuestao.alternativas = alts;
        novaQuestao.alternativaCorreta = document.getElementById(
          "alternativa-correta",
        ).value;
      } else {
        novaQuestao.linhasResposta = parseInt(
          document.getElementById("linhas-resposta").value,
        );
      }

      if (indice !== null) {
        self.state.prova.questoes[indice] = novaQuestao;
      } else {
        var validacao = App.validador.validarAdicaoQuestao(tipo);
        if (!validacao.permitido) {
          alert(validacao.mensagem);
          return;
        }
        self.state.adicionarQuestao(novaQuestao);
      }
      self.state.notificar();
      var modalEl = document.getElementById("modal-questao");
      var modal = bootstrap.Modal.getInstance(modalEl);
      modal.hide();
      self.atualizarListaQuestoes();
    });

  var modalEl = document.getElementById("modal-questao");
  var modal = new bootstrap.Modal(modalEl, { backdrop: "static" });
  modal.show();

  this.validarTipoSelecionado(tipoAtual);
};

UI.prototype.renderizarAlternativas = function (alternativas) {
  var container = document.getElementById("container-alternativas");
  if (!container) return;
  var html = "";
  alternativas.forEach(function (alt, i) {
    html += `<div class="input-group mb-1">
            <span class="input-group-text">${String.fromCharCode(65 + i)}</span>
            <input type="text" class="form-control" value="${alt}" placeholder="Alternativa ${String.fromCharCode(65 + i)}">
        </div>`;
  });
  container.innerHTML = html;
};

UI.prototype.atualizarSelectCorreta = function (alternativas, selecionada) {
  var select = document.getElementById("alternativa-correta");
  if (!select) return;
  var html = "";
  alternativas.forEach(function (_, i) {
    var letra = String.fromCharCode(65 + i);
    html += `<option value="${letra}" ${letra === selecionada ? "selected" : ""}>${letra}</option>`;
  });
  select.innerHTML = html;
};

UI.prototype.validarTipoSelecionado = function (tipo) {
  var msg = document.getElementById("msg-tipo");
  if (tipo === "dissertativa" && !App.validador.podeAdicionarDissertativa()) {
    msg.textContent =
      "Limite atingido: com 5 ou mais questões, apenas múltipla escolha é permitida.";
  } else {
    msg.textContent = "";
  }
};

UI.prototype.atualizarPreview = function () {
  var preview = document.getElementById("preview");
  if (!preview) return;
  var prova = this.state.prova;
  var cab = prova.cabecalho;

  // Analisa uso estimado e recomendações ecológicas de impressão
  var estimativa = App.motor.estimarOcupacao();

  // Injeta estilos adaptativos e responsivos de forma isolada
  // CORRIGIDO: Definido page-break-inside: auto e break-inside: auto nas questões para permitir cortes e fluidez ecológica total
  var estiloAdaptativo = `
    <style>
      .prova-documento, .prova-documento-print-wrapper {
        font-family: Arial, Helvetica, sans-serif !important;
        font-size: 11px !important; /* Fonte confortável para leitura no monitor do editor */
        line-height: 1.35 !important;
      }
      .prova-documento .questoes, .prova-documento-print-wrapper .questoes {
        column-count: 2;
        column-gap: 24px;
        column-rule: 1px dashed #cbd5e1;
        margin-top: 15px;
      }
      .prova-documento .questao, .prova-documento-print-wrapper .questao {
        display: block !important;
        width: 100% !important;
        box-sizing: border-box !important;
        overflow: hidden !important; /* Cria um novo BFC isolando a pergunta */
        margin-bottom: 14px !important;
        padding-bottom: 10px !important;
        border-bottom: 1px dashed #cbd5e1 !important; /* Divisor estrito para evitar colisões */
        page-break-inside: auto !important;
        break-inside: auto !important;
      }
      .prova-documento .questao:last-child, .prova-documento-print-wrapper .questao:last-child {
        border-bottom: none !important;
        margin-bottom: 0 !important;
        padding-bottom: 0 !important;
      }
      .prova-documento .questao p, .prova-documento-print-wrapper .questao p {
        margin-bottom: 6px !important;
        display: block !important;
      }
      .prova-documento .questao img, .prova-documento-print-wrapper .questao img,
      .prova-documento .questao .table-responsive, .prova-documento-print-wrapper .questao .table-responsive,
      .prova-documento .questao .formula-container, .prova-documento-print-wrapper .questao .formula-container {
        margin: 8px 0 !important;
        display: block !important;
      }
      .linha-pautada {
        height: 1.6em !important;
      }
      
      /* Preserva apenas a linha de alternativa sem quebrar ao meio */
      .prova-documento ol[type="A"] li, .prova-documento-print-wrapper ol[type="A"] li {
        page-break-inside: avoid;
        break-inside: avoid;
      }
      
      /* Ajuste de duas colunas responsivo no painel do editor */
      @media (min-width: 1200px) {
        .prova-documento .questoes {
          column-count: 2 !important;
          column-gap: 24px !important;
          column-rule: 1px dashed #cbd5e1 !important;
        }
      }
      @media (max-width: 1199px) {
        .prova-documento .questoes {
          column-count: 1 !important;
        }
      }

      /* NA IMPRESSÃO FISICA / PDF: Sempre Arial 10px absoluto e duas colunas ativas */
      @media print {
        .prova-documento, .prova-documento-print-wrapper {
          font-family: Arial, Helvetica, sans-serif !important;
          font-size: 10px !important; /* Sempre 10px ao imprimir */
          line-height: 1.25 !important;
        }
        .prova-documento .questoes, .prova-documento-print-wrapper .questoes {
          column-count: 2 !important;
          column-gap: 20px !important;
          column-rule: 1px dashed #000000 !important;
        }
        .prova-documento .questao, .prova-documento-print-wrapper .questao {
          display: block !important;
          width: 100% !important;
          box-sizing: border-box !important;
          overflow: hidden !important;
          margin-bottom: 10px !important;
          padding-bottom: 8px !important;
          border-bottom: 1px dashed #000000 !important;
          page-break-inside: auto !important;
          break-inside: auto !important;
        }
        .prova-documento .questao:last-child, .prova-documento-print-wrapper .questao:last-child {
          border-bottom: none !important;
          margin-bottom: 0 !important;
          padding-bottom: 0 !important;
        }
        .prova-documento ol[type="A"] li, .prova-documento-print-wrapper ol[type="A"] li {
          page-break-inside: avoid !important;
          break-inside: avoid !important;
        }
        .linha-pautada {
          height: 1.6em !important;
        }
      }
    </style>
  `;

  var optQuestoes = document.getElementById("opt-embaralhar-questoes");
  var optAlternativas = document.getElementById("opt-embaralhar-alternativas");
  var optGabarito = document.getElementById("opt-preencher-gabarito");

  var embaralharQuestoes = optQuestoes ? optQuestoes.checked : false;
  var embaralharAlternativas = optAlternativas
    ? optAlternativas.checked
    : false;
  var preencherGabarito = optGabarito ? optGabarito.checked : false;

  var questoesExibicao = JSON.parse(JSON.stringify(prova.questoes));

  if (embaralharAlternativas) {
    questoesExibicao.forEach(function (q) {
      if (
        q.tipo === "multipla" &&
        q.alternativas &&
        q.alternativas.length > 0
      ) {
        var altsMapeadas = q.alternativas.map(function (texto, idx) {
          var letraOriginal = String.fromCharCode(65 + idx);
          return {
            texto: texto,
            ehCorreta: q.alternativaCorreta === letraOriginal,
          };
        });

        altsMapeadas = Utils.embaralhar(altsMapeadas);
        q.alternativas = altsMapeadas.map(function (item) {
          return item.texto;
        });

        var novoIdx = -1;
        for (var aIdx = 0; aIdx < altsMapeadas.length; aIdx++) {
          if (altsMapeadas[aIdx].ehCorreta) {
            novoIdx = aIdx;
            break;
          }
        }
        if (novoIdx !== -1) {
          q.alternativaCorreta = String.fromCharCode(65 + novoIdx);
        }
      }
    });
  }

  if (embaralharQuestoes) {
    questoesExibicao = Utils.embaralhar(questoesExibicao);
  }

  var html = `
        <div class="prova-documento">
            ${ComponenteCabecalho.renderizarPreview(cab)}
            ${ComponenteIdentificacaoAluno.renderizarPreview()}
            
            <div class="questoes">
                ${questoesExibicao
                  .map(function (q, i) {
                    if (q.tipo === "multipla") {
                      return ComponenteQuestaoMultiplaEscolha.renderizarPreview(
                        q,
                        i,
                      );
                    } else {
                      return ComponenteQuestaoDissertativa.renderizarPreview(
                        q,
                        i,
                      );
                    }
                  })
                  .join("")}
            </div>
            
            ${
              questoesExibicao.length > 0
                ? ComponentesGabarito.gerarGabarito(
                    questoesExibicao.length,
                    questoesExibicao,
                    preencherGabarito,
                  )
                : ""
            }
            <div class="nota text-end mt-3"><strong>Nota:</strong> ________</div>
        </div>
    `;

  // Aplica estilos dinâmicos adaptativos calculados pelo motor de compactação inteligente
  preview.innerHTML = estiloAdaptativo + html;

  var estDiv = document.getElementById("estimativa-paginas");
  if (estDiv) {
    var idealClass = "";
    var recomendacao = "";

    // Exibe o status permanente da compactação e de duas colunas ativo
    var statusCompactacao =
      " <span class='badge bg-warning text-dark'>Layout Econômico (Duas Colunas e Fonte 10 Ativos)</span>";

    if (estimativa.totalPaginas <= 2) {
      idealClass = "alert-success";
      recomendacao =
        "<strong>Preferenciais (Ideal):</strong> Cabe perfeitamente em 1 folha frente e verso." +
        statusCompactacao;
    } else if (estimativa.totalPaginas <= 4) {
      idealClass = "alert-warning";
      recomendacao =
        "<strong>Aceitável:</strong> Consumirá até 2 folhas frente e verso." +
        statusCompactacao;
    } else {
      idealClass = "alert-danger";
      recomendacao =
        "<strong>Evitar (Alto consumo):</strong> Recomenda-se reduzir enunciados ou remover questões dissertativas para evitar o uso de mais de 2 folhas." +
        statusCompactacao;
    }

    estDiv.className = "mt-3 alert " + idealClass;
    estDiv.innerHTML = `
        <div>
            <h6 class="alert-heading font-weight-bold">Motor de Compactação Inteligente</h6>
            <p class="mb-1">Uso estimado de papel: <strong>${estimativa.totalPaginas} página(s)</strong></p>
            <small class="d-block mb-2 text-muted">
                ${estimativa.paginas
                  .map(function (p) {
                    return (
                      "Pág " + p.numero + ": " + p.ocupacaoPercentual + "%"
                    );
                  })
                  .join(" | ")}
            </small>
            <hr class="my-2">
            <span class="small d-block">${recomendacao}</span>
        </div>
    `;
  }
};
