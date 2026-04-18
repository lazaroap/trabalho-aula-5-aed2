var vetor1 = [
  43, 7, 91, 28, 65, 14, 37, 82, 50, 19, 73, 6, 44, 88, 31, 57, 12, 69, 25, 94,
  3, 48, 76, 33, 61, 17, 85, 40, 22, 59, 8, 71, 36, 53, 97, 15, 42, 68, 29, 84,
  11, 55, 78, 24, 47, 93, 20, 64, 39, 16,
];

var vetor2 = [
  0, 0, 0, 17, 0, 0, 83, 0, 0, 0, 0, 45, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 34, 0, 0,
  0, 71, 0, 0, 0, 0, 0, 0, 9, 0, 0, 0, 58, 0, 0, 0, 0, 26, 0, 0, 0, 0, 91, 0, 0,
];

var vetorOrdenado = [
  3, 3, 7, 7, 7, 12, 15, 15, 21, 21, 21, 28, 28, 35, 35, 42, 42, 42, 50, 50,
];

function contaZeros(vetor) {
  var contador = 0;
  for (let i = 0; i < vetor.length; i++) {
    if (vetor[i] === 0) {
      contador++;
    }
  }
  var porcentagem = (contador / vetor.length) * 100;

  console.log("Numero de zeros: " + contador);
  console.log("Porcentagem: " + porcentagem);
  if (porcentagem > 70) {
    console.log("Vetor Ineficiente: Recomenda-se compressão");
  }
}

function unique(vetor) {
  for (var i = 0; i < vetor.length; i++) {
    
  }
}

contaZeros(vetor2);
unique(vetorOrdenado);

// 13. Vetor Esparso: Escreva uma função que conte quantos elementos são "zero" em
// um vetor de 50 posições. Se mais de 70% forem zero, imprima "Vetor Ineficiente:
// Recomenda-se compressão".
// 14. Unique (Sem Set): Dado um vetor com valores repetidos e ordenados (ex: [1, 1, 2,
// 3, 3]), remova as duplicatas deslocando os elementos para a esquerda, deixando o
// vetor "limpo".
// 15. Merge de Ordenados: Dados dois vetores A e B já ordenados, crie o vetor C que
// combina ambos mantendo a ordem, sem usar o comando .sort().
