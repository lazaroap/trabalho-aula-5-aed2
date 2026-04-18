const vetor = [
  "4",
  "4",
  "4",
  "5",
  "5",
  "7",
  "8",
  "9",
  "10",
  "13",
  "15",
  "20",
  "21",
  "23",
  "24",
  "25",
  "25",
  "24",
  "20",
  "19",
  "15",
  "11",
  "8",
  "6",
];

let maior = 0;
let menor = 0;

function horaAgendada(vetor, hora) {
  return vetor[hora - 1];
}

function existeTemperatura(vetor, valorBuscado) {
  for (let i = 0; i < vetor.length; i++) {
    if (Number(vetor[i]) === valorBuscado) {
      return "índice da primeira ocorrencia: " + i;
    }
  }
  return "Valor nao encontrado : " + -1;
}

function maiorMenor(vetor) {
  menor = vetor[0];
  for (var i = 0; i < vetor.length; i++) {
    Number(vetor[i]) > maior ? (maior = Number(vetor[i])) : null;
    Number(vetor[i]) < menor ? (menor = Number(vetor[i])) : null;
  }
}

const temperatura = horaAgendada(vetor, 17);
const exTemp = existeTemperatura(vetor, 5);
maiorMenor(vetor);

console.log(temperatura);
console.log(exTemp);
console.log("Maior: " + maior);
console.log("Menor: " + menor);

// Vetor de 24 posições representando as temperaturas de cada hora do dia.
// 4. Acesso Direto: Demonstre a eficiência O(1). Crie uma função que receba o vetor e
// retorne a temperatura da "hora agendada" pelo usuário sem percorrer o array.
// 5. Busca Manual: Implemente uma função existeTemperatura(vetor, valorBuscado).
// Use um laço para percorrer o vetor e retorne o índice da primeira ocorrência. Se não
// encontrar, retorne -1.
// 6. Análise de Extremos: Implemente uma função que encontre o maior e o menor
// valor do vetor percorrendo-o apenas uma vez (Complexidade O(n)).
