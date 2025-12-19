function cumprimentar() {
  const nome = 'Camila'; // variável local
  var cumprimento = 'Olá'; // variável local
  console.log(`${cumprimento}, ${nome}!`); // “Olá, Camila!”
}

// as variáveis não podem ser acessada de fora da função
console.log((function`${cumprimento}, ${nome}!`)); // Dará erro de “not defined” no console