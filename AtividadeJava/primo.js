
const prompt = require('prompt-sync')();

function ehNumeroPrimo(num) {
  
  if (num <= 1) {
    return false;
  }

  
  if (num === 2) {
    return true;
  }

  
  if (num % 2 === 0) {
    return false;
  }

 
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) {
      return false; 
    }
  }

 
  return true;
}


const numeroUsuario = parseInt(prompt("Digite um número inteiro: "));


if (isNaN(numeroUsuario)) {
  console.log("Entrada inválida. Por favor, digite um número inteiro.");
} else {
  
  if (ehNumeroPrimo(numeroUsuario)) {
    console.log(`O número ${numeroUsuario} É um número primo.`);
  } else {
    console.log(`O número ${numeroUsuario} NÃO é um número primo.`);
  }
}