// exportadorPDF.js – Impressão e exportação para PDF
var ExportadorPDF = function (state) {
  this.state = state;
};

ExportadorPDF.prototype.imprimir = function () {
  window.print();
};
