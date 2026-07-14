// ui.js – Renderização da interface (editor e preview)
var UI = function (state) {
  this.state = state;
  this.state.onChange(this.atualizarPreview.bind(this));
};

UI.prototype.renderizarEditor = function () {
  var app = document.getElementById("app");
  if (!app) return;

  var layout = this.state.prova.layout || {
    orientacao: "portrait",
    tamanhoFonte: "normal",
    margem: "compacta",
  };

  app.innerHTML = `
        <div class="row">
            <div class="col-md-6 border-end p-4">
                <h2>Editor de Prova</h2>
                ${ComponenteCabecalho.renderizarFormulario(this.state.prova.cabecalho)}
                <hr>
                
                <!-- Painel de Configurações de Versão de Prova e Layout -->
                <div class="card mb-3 p-3 border-secondary-subtle shadow-sm bg-white">
                    <h5 class="card-title font-weight-bold" style="font-size: 1.05rem;">Configurações de Versão e Layout</h5>
                    <div class="form-check form-switch mb-2">
                        <input class="form-check-input" type="checkbox" id="opt-embaralhar-questoes">
                        <label class="form-check-label" for="opt-embaralhar-questoes">Embaralhar Questões</label>
                    </div>
                    <div class="form-check form-switch mb-3">
                        <input class="form-check-input" type="checkbox" id="opt-embaralhar-alternativas">
                        <label class="form-check-label" for="opt-embaralhar-alternativas">Embaralhar Alternativas</label>
                    </div>
                    
                    <div class="row g-2">
                        <div class="col-md-6">
                            <label class="form-label small fw-bold text-muted text-uppercase mb-1">Orientação da Folha</label>
                            <select class="form-select form-select-sm" id="layout-orientacao">
                                <option value="portrait" ${layout.orientacao === "portrait" ? "selected" : ""}>Retrato (Vertical)</option>
                                <option value="landscape" ${layout.orientacao === "landscape" ? "selected" : ""}>Paisagem (3 Colunas)</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label small fw-bold text-muted text-uppercase mb-1">Tamanho da Fonte</label>
                            <select class="form-select form-select-sm" id="layout-fonte">
                                <option value="normal" ${layout.tamanhoFonte === "normal" ? "selected" : ""}>Padrão (10-11pt)</option>
                                <option value="pequena" ${layout.tamanhoFonte === "pequena" ? "selected" : ""}>Pequena (9-10pt)</option>
                                <option value="ultra" ${layout.tamanhoFonte === "ultra" ? "selected" : ""}>Minúscula (8-9pt)</option>
                            </select>
                        </div>
                        <div class="col-12 mt-2">
                            <label class="form-label small fw-bold text-muted text-uppercase mb-1">Margens de Impressão</label>
                            <select class="form-select form-select-sm" id="layout-margem">
                                <option value="normal" ${layout.margem === "normal" ? "selected" : ""}>Padrão (12mm)</option>
                                <option value="compacta" ${layout.margem === "compacta" ? "selected" : ""}>Compacta (8mm) - Econômica</option>
                                <option value="ultra" ${layout.margem === "ultra" ? "selected" : ""}>Ultra Estreita (5mm) - Máxima Ocupação</option>
                            </select>
                        </div>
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

  // Escuta de mudanças nos seletores de layout e comportamento de embaralhar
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

  var selOrientacao = document.getElementById("layout-orientacao");
  if (selOrientacao) {
    selOrientacao.addEventListener("change", function () {
      self.state.prova.layout.orientacao = this.value;
      self.state.notificar();
    });
  }

  var selFonte = document.getElementById("layout-fonte");
  if (selFonte) {
    selFonte.addEventListener("change", function () {
      self.state.prova.layout.tamanhoFonte = this.value;
      self.state.notificar();
    });
  }

  var selMargem = document.getElementById("layout-margem");
  if (selMargem) {
    selMargem.addEventListener("change", function () {
      self.state.prova.layout.margem = this.value;
      self.state.notificar();
    });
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
  var estiloAdaptativo = this.obterEstiloAdaptativoHtml();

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

  // Previne a perda dos estilos dinâmicos de impressão injetando as regras junto ao HTML reescrito
  preview.innerHTML = estiloAdaptativo + printHTML;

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

// Gera as regras CSS parametrizadas em tempo de execução
UI.prototype.obterEstiloAdaptativoHtml = function () {
  var prova = this.state.prova;
  var estimativa = App.motor.estimarOcupacao();
  var layout = prova.layout || {
    orientacao: "portrait",
    tamanhoFonte: "normal",
    margem: "compacta",
  };

  var folhaLargura = layout.orientacao === "landscape" ? "297mm" : "210mm";
  var folhaAltura = layout.orientacao === "landscape" ? "210mm" : "297mm";

  return `
    <style>
      /* Ajustes para a folha simulada na tela do editor */
      #preview.prova-preview {
        padding: ${estimativa.margemValue}mm !important;
        width: 100% !important;
        max-width: ${folhaLargura} !important;
        min-height: ${folhaAltura} !important;
        box-sizing: border-box !important;
        transition: all 0.2s ease-in-out;
      }
      
      #preview .prova-documento, 
      #preview .prova-documento-print-wrapper {
        font-family: Arial, Helvetica, sans-serif !important;
        font-size: ${estimativa.escalaFontEditor}px !important; 
        line-height: ${estimativa.escalaLineHeight} !important;
      }
      
      #preview .questoes {
        column-count: ${estimativa.colunas} !important;
        column-gap: 20px !important;
        column-rule: 1px dashed #cbd5e1 !important;
        margin-top: 15px !important;
      }
      
      #preview .questao {
        display: block !important;
        width: 100% !important;
        box-sizing: border-box !important;
        overflow: hidden !important;
        margin-bottom: ${estimativa.questaoSpacing}px !important;
        padding-bottom: ${estimativa.questaoPadding}px !important;
        border-bottom: 1px dashed #cbd5e1 !important;
        page-break-inside: auto !important;
        break-inside: auto !important;
      }
      
      #preview .questao:last-child {
        border-bottom: none !important;
        margin-bottom: 0 !important;
        padding-bottom: 0 !important;
      }
      
      #preview .questao p {
        margin-bottom: 6px !important;
        display: block !important;
      }
      
      #preview .questao img {
        max-width: ${estimativa.escalaImage}% !important;
        height: auto !important;
        margin: 8px 0 !important;
        display: block !important;
      }
      
      #preview .questao .table-responsive, 
      #preview .questao .formula-container {
        margin: 8px 0 !important;
        display: block !important;
      }
      
      #preview .linha-pautada {
        height: ${estimativa.escalaLinhaPautada}em !important;
      }
      
      #preview ol[type="A"] li {
        page-break-inside: avoid !important;
        break-inside: avoid !important;
      }
      
      @media (max-width: 1199px) {
        #preview .questoes {
          column-count: 1 !important;
        }
      }

      /* AJUSTES CIRÚRGICOS PARA IMPRESSÃO FÍSICA E PDF */
      @media print {
        @page {
          size: A4 ${layout.orientacao} !important;
          margin: ${estimativa.margemValue}mm !important;
        }
        
        #preview, .prova-documento-print-wrapper {
          width: 100% !important;
          max-width: 100% !important;
          padding: 0 !important;
          margin: 0 !important;
        }
        
        #preview .prova-documento, 
        #preview .prova-documento-print-wrapper {
          font-family: Arial, Helvetica, sans-serif !important;
          font-size: ${estimativa.escalaFontPrint}px !important; 
          line-height: ${estimativa.escalaLineHeight} !important;
        }
        
        #preview .questoes {
          column-count: ${estimativa.colunas} !important;
          column-gap: 20px !important;
          column-rule: 1px dashed #000000 !important;
        }
        
        #preview .questao {
          display: block !important;
          width: 100% !important;
          box-sizing: border-box !important;
          overflow: hidden !important;
          margin-bottom: ${estimativa.questaoSpacing}px !important;
          padding-bottom: ${estimativa.questaoPadding}px !important;
          border-bottom: 1px dashed #000000 !important;
          page-break-inside: auto !important;
          break-inside: auto !important;
        }
        
        #preview .questao:last-child {
          border-bottom: none !important;
          margin-bottom: 0 !important;
          padding-bottom: 0 !important;
        }
        
        #preview .questao img {
          max-width: ${estimativa.escalaImage}% !important;
          height: auto !important;
        }
        
        #preview ol[type="A"] li {
          page-break-inside: avoid !important;
          break-inside: avoid !important;
        }
        
        #preview .linha-pautada {
          height: ${estimativa.escalaLinhaPautada}em !important;
        }
      }
    </style>
  `;
};

UI.prototype.atualizarPreview = function () {
  var preview = document.getElementById("preview");
  if (!preview) return;
  var prova = this.state.prova;
  var cab = prova.cabecalho;

  // Analisa uso estimado e escala calculada dinamicamente
  var estimativa = App.motor.estimarOcupacao();

  // Injeta estilos adaptativos responsivos e de impressão usando as escalas do motor
  var estiloAdaptativo = this.obterEstiloAdaptativoHtml();

  var optQuestoes = document.getElementById("opt-embaralhar-questoes");
  var optAlternativas = document.getElementById("opt-embaralhar-alternativas");

  var embaralharQuestoes = optQuestoes ? optQuestoes.checked : false;
  var embaralharAlternativas = optAlternativas
    ? optAlternativas.checked
    : false;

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
                    false, // Pré-visualização sem preenchimento gabarito oficial para o aluno
                  )
                : ""
            }
            <div class="nota text-end mt-3"><strong>Nota:</strong> ________</div>
        </div>
    `;

  // Aplica estilos dinâmicos adaptativos calculados pelo motor
  preview.innerHTML = estiloAdaptativo + html;

  var estDiv = document.getElementById("estimativa-paginas");
  if (estDiv) {
    var idealClass = "";
    var recomendacao = "";

    // Exibe o status da compactação baseando-se no nível selecionado
    var statusCompactacao = "";
    if (estimativa.compactada) {
      statusCompactacao = ` <span class='badge bg-warning text-dark'>Modo Econômico Ativo (${estimativa.levelName}: Fonte ${estimativa.escalaFontPrint}px)</span>`;
    } else {
      statusCompactacao =
        " <span class='badge bg-success text-white'>Layout Padrão (Sem Compactação)</span>";
    }

    if (estimativa.totalPaginas <= 2) {
      idealClass = "alert-success";
      recomendacao =
        "<strong>Recomendação Ecológica:</strong> Cabe perfeitamente em 1 folha frente e verso." +
        statusCompactacao;
    } else if (estimativa.totalPaginas <= 4) {
      idealClass = "alert-warning";
      recomendacao =
        "<strong>Aceitável:</strong> Consumirá até 2 folhas frente e verso." +
        statusCompactacao;
    } else {
      idealClass = "alert-danger";
      recomendacao =
        "<strong>Evitar (Alto consumo):</strong> Recomenda-se reduzir enunciados ou remover algumas questões dissertativas para não exceder 2 folhas." +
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
