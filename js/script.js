// ===== Menu do celular =====
const menuBotao = document.getElementById("menuBotao");
const menu = document.getElementById("menu");

menuBotao.addEventListener("click", function () {
  menu.classList.toggle("aberto");
});

// ===== Formulário de contato =====
const formulario = document.getElementById("formulario");
const aviso = document.getElementById("aviso");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  if (nome === "" || email === "" || mensagem === "") {
    aviso.textContent = "Preencha todos os campos.";
  } else {
    aviso.textContent = "Obrigado, " + nome + "! Mensagem enviada.";
    formulario.reset();
  }
});
