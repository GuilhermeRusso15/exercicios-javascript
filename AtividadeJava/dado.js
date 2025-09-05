
const prompt = require('prompt-sync')();

function jogarDados() {
  console.log("--- Jogo de Dados: Quem Tira o Maior Número Vence! ---");

  
  const jogador1 = prompt("Jogador 1: Pressione Enter para rolar o dado.");
  const dado1 = Math.floor(Math.random() * 6) + 1;
  console.log(`Jogador 1 tirou: ${dado1}`);
  
  
  const jogador2 = prompt("Jogador 2: Pressione Enter para rolar o dado.");
  const dado2 = Math.floor(Math.random() * 6) + 1;
  console.log(`Jogador 2 tirou: ${dado2}`);
  
  console.log("-------------------------------------------------");

  
  if (dado1 > dado2) {
    console.log("🎉 O Vencedor é o Jogador 1!");
  } else if (dado2 > dado1) {
    console.log("🎉 O Vencedor é o Jogador 2!");
  } else {
    console.log("🤝 Empate! Ninguém venceu.");
  }
  
  console.log("-------------------------------------------------");
  
  
  const jogarNovamente = prompt("Deseja jogar novamente? (s/n): ").toLowerCase();
  if (jogarNovamente === 's') {
    console.clear(); 
    jogarDados();
  } else {
    console.log("Obrigado por jogar!");
  }
}


jogarDados();