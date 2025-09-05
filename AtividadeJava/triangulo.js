const prompt = require('prompt-sync')();

function calcularRetangulo() {
  const base = parseFloat(prompt("Digite a base do retângulo: "));
  const altura = parseFloat(prompt("Digite a altura do retângulo: "));
  const area = base * altura;
  const perimetro = 2 * (base + altura);
  console.log(`Área do retângulo: ${area.toFixed(2)}`);
  console.log(`Perímetro do retângulo: ${perimetro.toFixed(2)}`);
}

function calcularQuadrado() {
  const lado = parseFloat(prompt("Digite o lado do quadrado: "));
  const area = lado * lado;
  const perimetro = 4 * lado;
  console.log(`Área do quadrado: ${area.toFixed(2)}`);
  console.log(`Perímetro do quadrado: ${perimetro.toFixed(2)}`);
}

function calcularCircunferencia() {
  const raio = parseFloat(prompt("Digite o raio da circunferência: "));
  const area = Math.PI * raio ** 2;
  const perimetro = 2 * Math.PI * raio;
  console.log(`Área da circunferência: ${area.toFixed(2)}`);
  console.log(`Perímetro da circunferência: ${perimetro.toFixed(2)}`);
}

function calcularTriangulo() {
  const lado1 = parseFloat(prompt("Digite o primeiro lado do triângulo: "));
  const lado2 = parseFloat(prompt("Digite o segundo lado do triângulo: "));
  const lado3 = parseFloat(prompt("Digite o terceiro lado do triângulo: "));
  const perimetro = lado1 + lado2 + lado3;
  console.log(`Perímetro do triângulo: ${perimetro.toFixed(2)}`);
}

function exibirMenu() {
  console.log(`
    --- Menu de Opções ---
    1. Calcular Retângulo
    2. Calcular Quadrado
    3. Calcular Circunferência
    4. Calcular Triângulo
    5. Sair
    ----------------------
  `);
}

function main() {
  let opcao;
  do {
    exibirMenu();
    opcao = prompt("Escolha uma opção: ");
    console.clear();

    switch (opcao) {
      case '1':
        calcularRetangulo();
        break;
      case '2':
        calcularQuadrado();
        break;
      case '3':
        calcularCircunferencia();
        break;
      case '4':
        calcularTriangulo();
        break;
      case '5':
        console.log("Saindo...");
        break;
      default:
        console.log("Opção inválida. Tente novamente.");
        break;
    }
    console.log("\n--- Pressione Enter para continuar ---");
    prompt(); 
    console.clear();
  } while (opcao !== '5');
}

main();