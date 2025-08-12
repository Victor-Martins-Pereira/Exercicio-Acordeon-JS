const textos = document.querySelectorAll(".caixa-pergunta");

textos.forEach((pergunta) => {
  pergunta.addEventListener("click", () => {
    textos.forEach((item) => {
      if (item !== pergunta) {
        item.classList.remove("ativa");
      }
    });
    if (pergunta.classList.contains("ativa")) {
      pergunta.classList.remove("ativa");
    } else {
      pergunta.classList.add("ativa");
    }
  });
});
