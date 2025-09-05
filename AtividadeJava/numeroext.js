
const prompt = require('prompt-sync')();


const nomesNumeros = [
  "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez",
  "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete",
  "dezoito", "dezenove", "vinte"
];


const numeroDigitado = parseInt(prompt("Digite um número inteiro de 1 a 20: "));

if (isNaN(numeroDigitado) || numeroDigitado < 1 || numeroDigitado > 20) {
  console.log("Entrada inválida. Por favor, digite um número entre 1 e 20.");
} else {
  
  const indice = numeroDigitado - 1;
  const nomePorExtenso = nomesNumeros[indice];
  console.log(`O número ${numeroDigitado} por extenso é: ${nomePorExtenso}.`);
}