let escolhido = false;

function escolherPill(cor) {
  if (escolhido) return;
  escolhido = true;

  const resultadoDiv = document.getElementById("resultado");
  resultadoDiv.style.display = "block";

  if (cor === "vermelha") {
    resultadoDiv.textContent = "5";
  } else {
    let numero;
    do {
      numero = Math.floor(Math.random() * 9) + 1;
    } while (numero === 5);
    resultadoDiv.textContent = numero;
  }

  // Desativar cliques depois da escolha
  document.querySelectorAll(".pill").forEach(p => p.classList.add("disabled"));
}
