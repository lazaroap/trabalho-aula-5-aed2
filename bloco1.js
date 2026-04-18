let vetor = new Array(10).fill(null);
let contadorInserir = 0;
let contadorRemover = 0;

function inserirNoInicio(vetor, novoPaciente) {
  for (var i = vetor.length - 1; i >= 0; i--) {
    i === 0 ? (vetor[0] = novoPaciente) : (vetor[i] = vetor[i - 1]);
    contadorInserir++;
  }
}

function removerDaPosicao(vetor, indice) {
  vetor[indice] = null;

  for (var i = indice; i < vetor.length; i++) {
    i === vetor.length - 1 ? (vetor[i] = null) : (vetor[i] = vetor[i + 1]);
    contadorRemover++;
  }
}

inserirNoInicio(vetor, "teste");
inserirNoInicio(vetor, "teste1");
inserirNoInicio(vetor, "teste2");

removerDaPosicao(vetor, 1);

console.log(vetor);
console.log("Contador inserir: " + contadorInserir);
console.log("Contador remover: " + contadorRemover);

// 1. Inserção em O(n): Crie uma função inserirNoInicio(vetor, novoPaciente). Você deve
// percorrer o vetor do fim para o começo, movendo cada elemento uma posição para
// a direita, e então inserir o novo paciente no índice 0.

// 2. Remoção com Compactação: Crie uma função removerDaPosicao(vetor, indice).
// Após apagar o dado, mova todos os elementos à direita para a esquerda, garantindo
// que não fiquem "buracos" (valores nulos/undefined) no meio do vetor.

// 3. Contador de Custo: Altere as funções anteriores para que elas retornem, além do
// vetor, o número de vezes que o computador precisou "mover" um dado na memória.
// Compare o custo de inserir no índice 0 vs. inserir no último índice vago.

// DUVIDA
// Compare o custo de inserir no índice 0 vs. inserir no último índice vago.
// nao tem inserir no ultimo indice vago
