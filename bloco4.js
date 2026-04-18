let vetor = [34, 12, 240, 5, 90, 23, 61, 47, 8, 55, 33, 19, 72, 250, 11, 66];

// [34, 12, 240, 5]
// [90, 23, 61, 47]
// [8,  55, 33, 19]
// [72, 250,11, 66]

function encontrarValor(linha, coluna) {
  if (linha > 3 || coluna > 3) {
    return "Valores fora do range, máximo é 3";
  } else {
    let aux = linha * 4 + coluna;
    console.log(vetor[aux]);
  }
}

function contraste() {
  for (var i = 0; i < vetor.length; i++) {
    vetor[i] = vetor[i] * 1.2;
    if (vetor[i] > 255) {
      vetor[i] = 255;
    }
  }
  console.log(vetor);
}

function inversao() {
  const meio = Math.floor(vetor.length / 2);
  for (var i = 0; i < meio; i++) {
    var aux = vetor[i];
    vetor[i] = vetor[vetor.length - i - 1];
    vetor[vetor.length - i - 1] = aux;
  }
  console.log(vetor);
}

encontrarValor(2, 3);
contraste();
inversao();

// Uma imagem 4x4 representada por um vetor linear de 16 posições.
// 10. Mapeamento de Coordenadas: Dada uma linha L e uma coluna C, crie a lógica
// para encontrar o valor no vetor linear.
// Fórmula: valor = vetor[linha * largura + coluna]
// 11. Filtro de Contraste: Percorra o vetor de pixels e multiplique cada valor por 1.2. Se o
// resultado for maior que 255, force o valor para 255 (Truncamento).
// 12. Inversão In-Place: Inverta a ordem de todos os elementos do vetor sem criar um
// vetor reserva. Use uma variável aux para trocar os elementos das extremidades até
// chegar ao meio.
