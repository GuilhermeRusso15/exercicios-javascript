
const readline = require('readline');


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


rl.question('Digite um número:', (numeroDigitado) => {
 
  const numero = parseInt(numeroDigitado);

  
  if (isNaN(numero)) {
    console.log('Valor inválido. Por favor, digite um número.');
  } else {
    
    if (numero % 2 === 0) {
      console.log(`O número ${numero} é par.`);
    } else {
      console.log(`O número ${numero} é ímpar.`);
    }
  }

  
  rl.close();
});