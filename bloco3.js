let vetor = new Array(5).fill(null);
let vetorAux;
const els = ["a", "b", "c", "d", "e", "f"];
let error = false;

for (let i = 0; i < els.length; i++) {
  if (i >= vetor.length) {
    error = true;
    console.log("Erro: Overflow de Memória");

    break;
  } else {
    vetor[i] = els[i];
    console.log("Itens: " + (i + 1) + " | Capacidade real: " + vetor.length);
  }
}

console.log(vetor);

if (error) {
  vetorAux = new Array(10).fill(null);

  for (var i = 0; i < vetor.length; i++) {
    vetorAux[i] = vetor[i];
  }

  if (els.length > vetor.length) {
    for (var i = vetor.length; i < els.length; i++) {
      console.log(
        "Itens: " + (i + 1) + " | Capacidade real: " + vetorAux.length,
      );
      vetorAux[i] = els[i];
    }

    vetor = null;
  }

  console.log(vetorAux);
}

// Simulação de como o Python/JS gerencia memória internamente.
// 7. Estouro de Capacidade: Crie um vetor de tamanho 5. Tente inserir 6 elementos
// usando um contador manual. Quando o contador superar o tamanho, exiba a
// mensagem: "Erro: Overflow de Memória".
// 8. Estratégia de Expansão: Ao detectar o erro do exercício anterior, o programa deve:
// ○ Criar um novo vetor com o dobro do tamanho (10).
// ○ Copiar os dados do vetor antigo para o novo.
// ○ Deletar o vetor antigo (ou deixar o Garbage Collector agir).
// 9. Relatório de Overhead: A cada inserção, imprima: Itens: X | Capacidade Real: Y.
//Observe como a capacidade aumenta em saltos, e não um a um.
