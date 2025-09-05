// Importa a biblioteca para ler a entrada do usuário
const prompt = require('prompt-sync')();

// Função para calcular a média e determinar a situação do aluno
function verificarAprovacaoERecuperacao() {
  console.log("Olá! Vamos calcular a média de 3 notas.");

  let somaDasNotas = 0;

  // Loop para ler as 3 notas
  for (let i = 1; i <= 3; i++) {
    let nota;
    let entradaValida = false;

    // Garante que a entrada seja um número válido
    while (!entradaValida) {
      const input = prompt(`Digite a nota ${i}: `);
      nota = parseFloat(input);

      if (isNaN(nota) || nota < 0 || nota > 10) {
        console.log("Entrada inválida. Por favor, digite um número entre 0 e 10.");
      } else {
        somaDasNotas += nota;
        entradaValida = true;
      }
    }
  }

  // Calcula a média das notas
  const media = somaDasNotas / 3;

  // Exibe a média com duas casas decimais
  console.log(`\nA média do aluno é: ${media.toFixed(2)}`);

  // Condição para determinar a situação do aluno
  const notaParaAprovacao = 7.0;

  if (media >= notaParaAprovacao) {
    console.log("Parabéns! Aluno Aprovado.");
    console.log("Você não precisa ir para a recuperação.");
  } else {
    console.log("Aluno Reprovado.");
    console.log("Você precisa ir para a recuperação.");
  }
}

// Chama a função principal para iniciar o programa
verificarAprovacaoERecuperacao();