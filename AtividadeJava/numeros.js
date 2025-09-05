
function gerarNumerosAleatorios(quantidade, min, max) {
  const numerosGerados = [];
  
  
  min = Math.ceil(min);
  max = Math.floor(max);

  for (let i = 0; i < quantidade; i++) {
    
    const numeroAleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
    numerosGerados.push(numeroAleatorio);
  }

  return numerosGerados;
}


const quantidadeDeNumeros = 1000;
const valorMinimo = 1;
const valorMaximo = 1000;


const listaDeNumeros = gerarNumerosAleatorios(quantidadeDeNumeros, valorMinimo, valorMaximo);


console.log(`Foram gerados ${listaDeNumeros.length} números aleatórios.`);
console.log(listaDeNumeros);

