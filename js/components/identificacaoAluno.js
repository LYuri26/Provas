// js/components/identificacaoAluno.js – Bloco de Identificação do Aluno
var ComponenteIdentificacaoAluno = {
  renderizarPreview: function () {
    return `
            <div class="identificacao-aluno border p-3 my-3 bg-light rounded" style="font-size: 0.95rem; border-color: #cbd5e1 !important;">
                <div class="row align-items-center">
                    <div class="col-12 mb-2">
                        <strong>Aluno:</strong> _________________________________________________________________
                    </div>
                    <div class="col-6"><strong>Turma:</strong> _________________</div>
                    <div class="col-6"><strong>Data:</strong> ____/____/________</div>
                </div>
            </div>
        `;
  },
};
