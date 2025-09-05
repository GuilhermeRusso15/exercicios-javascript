
const prompt = require('prompt-sync')();


function converterFahrenheitParaCelsius(fahrenheit) {
  
  const celsius = (5 / 9) * (fahrenheit - 32);
  return celsius;
}


const temperaturaFahrenheit = parseFloat(prompt("Digite a temperatura em Fahrenheit: "));


if (isNaN(temperaturaFahrenheit)) {
  console.log("Entrada inválida. Por favor, digite um número.");
} else {
  
  const temperaturaCelsius = converterFahrenheitParaCelsius(temperaturaFahrenheit);
  console.log(`${temperaturaFahrenheit}°F equivalem a ${temperaturaCelsius.toFixed(2)}°C`);
}