
const prompt = require('prompt-sync')();

function calculadora() {
  console.log("--- Calculadora Básica ---");
  console.log("Operações disponíveis: +, -, *, /");
  
  
  while (true) {
    
    let num1 = parseFloat(prompt("Digite o primeiro número: "));
    if (isNaN(num1)) {
      console.log("Erro: O primeiro valor não é um número. Por favor, reinicie.");
      continue;
    }

    
    const operador = prompt("Digite o operador (+, -, *, /): ");
    if (operador !== '+' && operador !== '-' && operador !== '*' && operador !== '/') {
      console.log("Erro: Operador inválido. Por favor, use +, -, * ou /.");
      continue;
    }

    
    let num2 = parseFloat(prompt("Digite o segundo número: "));
    if (isNaN(num2)) {
      console.log("Erro: O segundo valor não é um número. Por favor, reinicie.");
      continue;
    }

    let resultado;

    
    switch (operador) {
      case '+':
        resultado = num1 + num2;
        break;
      case '-':
        resultado = num1 - num2;
        break;
      case '*':
        resultado = num1 * num2;
        break;
      case '/':
        
        if (num2 === 0) {
          console.log("Erro: Divisão por zero não é permitida.");
          continue; 
        }
        resultado = num1 / num2;
        break;
    }

   
    console.log(`\nResultado: ${num1} ${operador} ${num2} = ${resultado.toFixed(2)}\n`);
    
    
    const continuar = prompt("Deseja fazer outro cálculo? (s/n): ").toLowerCase();
    if (continuar !== 's') {
      console.log("Calculadora encerrada.");
      break; 
    }
  }
}


calculadora();