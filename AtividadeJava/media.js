
const prompt = require('prompt-sync')();

function calcularMedia() {
  let soma = 0;
  const totalDeNumeros = 5;

  console.log("Por favor, digite 5 números:");

  
  for (let i = 1; i <= totalDeNumeros; i++) {
    let numero;
    let entradaValida = false;

    
    while (!entradaValida) {
      const input = prompt(`Digite o número ${i}: `);
      numero = parseFloat(input);

      if (isNaN(numero)) {
        console.log("Entrada inválida. Por favor, digite um número.");
      } else {
        soma += numero;
        entradaValida = true;
      }
    }
  }

 
  const media = soma / totalDeNumeros;

  
  console.log(`\nA soma dos números é: ${soma.toFixed(2)}`);
  console.log(`A média entre os 5 números é: ${media.toFixed(2)}`);
}


calcularMedia();