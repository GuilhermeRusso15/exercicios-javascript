// Importa a biblioteca para ler a entrada do usuário
const prompt = require('prompt-sync')();

function calcularIMC() {
  console.log("Olá! Vamos calcular o seu Índice de Massa Corporal (IMC).");

  // 1. Receber o peso do usuário
  let peso;
  let pesoValido = false;
  while (!pesoValido) {
    const inputPeso = prompt("Digite o seu peso em quilogramas (ex: 70.5): ");
    peso = parseFloat(inputPeso.replace(',', '.')); // Substitui vírgula por ponto e converte para número
    if (isNaN(peso) || peso <= 0) {
      console.log("Peso inválido. Por favor, digite um valor numérico positivo.");
    } else {
      pesoValido = true;
    }
  }

  // 2. Receber a altura do usuário
  let altura;
  let alturaValida = false;
  while (!alturaValida) {
    const inputAltura = prompt("Digite a sua altura em metros (ex: 1.75): ");
    altura = parseFloat(inputAltura.replace(',', '.')); // Substitui vírgula por ponto e converte para número
    if (isNaN(altura) || altura <= 0) {
      console.log("Altura inválida. Por favor, digite um valor numérico positivo.");
    } else {
      alturaValida = true;
    }
  }

  // 3. Calcular o IMC
  // A fórmula é: IMC = peso / (altura * altura)
  const imc = peso / (altura * altura);

  // 4. Determinar a categoria do IMC
  let categoria;
  if (imc < 18.5) {
    categoria = "Abaixo do peso";
  } else if (imc >= 18.5 && imc <= 24.9) {
    categoria = "Peso normal";
  } else if (imc >= 25.0 && imc <= 29.9) {
    categoria = "Sobrepeso";
  } else if (imc >= 30.0 && imc <= 34.9) {
    categoria = "Obesidade grau 1";
  } else if (imc >= 35.0 && imc <= 39.9) {
    categoria = "Obesidade grau 2";
  } else {
    categoria = "Obesidade grau 3 (Mórbida)";
  }

  // 5. Exibir o resultado
  console.log(`\nO seu IMC é: ${imc.toFixed(2)}`);
  console.log(`Classificação: ${categoria}`);
}

// Inicia o programa
calcularIMC();