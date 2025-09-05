function inverterString(str) {
  
  const arrayDeCaracteres = str.split('');

  
  const arrayInvertido = arrayDeCaracteres.reverse();

  
  const stringInvertida = arrayInvertido.join('');

  return stringInvertida;
}


const numeroOriginal = "849";
const numeroInvertido = inverterString(numeroOriginal);
console.log(`O número original é: ${numeroOriginal}`);
console.log(`O número invertido é: ${numeroInvertido}`); 

console.log('---');


const palavraOriginal = "hello";
const palavraInvertida = inverterString(palavraOriginal);
console.log(`A palavra original é: ${palavraOriginal}`);
console.log(`A palavra invertida é: ${palavraInvertida}`); 