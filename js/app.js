// app.js – Inicialização da aplicação
window.App = window.App || {};

document.addEventListener("DOMContentLoaded", function () {
  App.state = new State();
  App.validador = new Validador(App.state);
  App.motor = new MotorCompactacao(App.state);
  App.exportador = new ExportadorPDF(App.state);
  App.ui = new UI(App.state);

  // Renderiza interface e preview inicial
  App.ui.renderizarEditor();
  App.ui.atualizarPreview();
});
