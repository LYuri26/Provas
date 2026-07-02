// js/components/cabecalho.js – Componente de Cabeçalho Institucional
var ComponenteCabecalho = {
  // Converte a data nativa YYYY-MM-DD para o formato brasileiro DD/MM/YYYY
  formatarData: function (dataStr) {
    if (!dataStr) return "____/____/________";
    var partes = dataStr.split("-");
    if (partes.length === 3) {
      return partes[2] + "/" + partes[1] + "/" + partes[0];
    }
    return dataStr;
  },
  renderizarFormulario: function (cab) {
    return `
            <div class="mb-3">
                <label class="form-label font-weight-bold">Instituição</label>
                <input type="text" class="form-control" id="cab-instituicao" value="${cab.instituicao}">
            </div>
<div class="mb-3 d-none">
    <label class="form-label fw-bold">Logo (URL ou Base64)</label>
    <input type="text" class="form-control" id="cab-logo" value="${cab.logo}">
</div>
            <div class="mb-3">
                <label class="form-label font-weight-bold">Curso</label>
                <input type="text" class="form-control" id="cab-curso" value="${cab.curso}">
            </div>
            <div class="mb-3">
                <label class="form-label font-weight-bold">Professor</label>
                <input type="text" class="form-control" id="cab-professor" value="${cab.professor}">
            </div>
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label font-weight-bold">Cidade</label>
                    <input type="text" class="form-control" id="cab-cidade" value="${cab.cidade}">
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label font-weight-bold">Data</label>
                    <input type="date" class="form-control" id="cab-data" value="${cab.data}">
                </div>
            </div>
            <div class="mb-2">
                <label class="form-label font-weight-bold">Valor da Prova</label>
                <input type="text" class="form-control" id="cab-valor" value="${cab.valor}">
            </div>
            <div class="mb-2">
                <label class="form-label font-weight-bold">Instruções (Pressione enter para cada instrução)</label>
                <textarea class="form-control" id="cab-instrucoes" rows="4">${cab.instrucoes}</textarea>
            </div>
            <button id="btn-salvar-cabecalho" class="btn btn-secondary mt-2 w-100">Atualizar Cabeçalho</button>
        `;
  },
  renderizarPreview: function (cab) {
    // CORRIGIDO: Realiza a quebra de tópicos utilizando quebras de linha físicas capturadas do textarea
    var listaInstrucoes = cab.instrucoes
      ? cab.instrucoes.split(/\r?\n/).filter(function (linha) {
          return linha.trim() !== "";
        })
      : [];

    return `
                <div class="cabecalho text-center mb-3">
                    <div class="d-flex align-items-center justify-content-between border-bottom pb-2 mb-2">
                        <img src="${cab.logo}" alt="Logo" style="height: 50px; max-width: 150px; object-fit: contain;">
                        <div class="text-end">
                            <h4 class="m-0" style="font-weight: bold; font-family: serif;">${cab.instituicao}</h4>
                            <small class="text-muted">${cab.cidade || ""} ${cab.data ? "| " + ComponenteCabecalho.formatarData(cab.data) : ""}</small>
                        </div>
                    </div>
                    <div class="row text-start mt-2" style="font-size: 0.95rem;">
                        <div class="col-md-6 mb-1"><strong>Curso:</strong> ${cab.curso || "__________________"}</div>
                        <div class="col-md-6 mb-1"><strong>Professor:</strong> ${cab.professor || "__________________"}</div>
                        <div class="col-md-6"><strong>Valor:</strong> ${cab.valor || "______"}</div>
                    </div>
                    <hr class="my-2 border-dark" style="opacity: 1;">
                    <div class="text-start mt-2" style="font-size: 0.9rem;">
                        <strong>Instruções:</strong>
                        <ol class="ps-3 mt-1 mb-0">
                            ${listaInstrucoes
                              .map(function (inst) {
                                return "<li>" + Utils.sanitizar(inst) + "</li>";
                              })
                              .join("")}
                        </ol>
                    </div>
                </div>
            `;
  },
};
