// ===== Menu do celular =====
const menuBotao = document.getElementById("menuBotao");
const menu = document.getElementById("menu");

menuBotao.addEventListener("click", function () {
  menu.classList.toggle("aberto");
});

// fecha o menu quando clica em algum link
const linksMenu = document.querySelectorAll(".menu a");

for (let i = 0; i < linksMenu.length; i++) {
  linksMenu[i].addEventListener("click", function () {
    menu.classList.remove("aberto");
  });
}

// ===== Formulário de contato =====
const formulario = document.getElementById("formulario");
const aviso = document.getElementById("aviso");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (nome === "" || email === "" || mensagem === "") {
    aviso.textContent = "Preencha todos os campos.";
    aviso.className = "erro";
  } else if (!email.includes("@") || !email.includes(".")) {
    aviso.textContent = "Digite um e-mail válido.";
    aviso.className = "erro";
  } else {
    aviso.textContent = "Obrigado, " + nome + "! Mensagem enviada.";
    aviso.className = "sucesso";
    formulario.reset();
  }
});

// ===== Botão de voltar ao topo =====
const botaoTopo = document.getElementById("botaoTopo");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    botaoTopo.classList.add("mostrar");
  } else {
    botaoTopo.classList.remove("mostrar");
  }
});
