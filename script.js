// Coloque aqui o seu número de WhatsApp (com DDI + DDD, só números) para testar o redirecionamento
const WHATSAPP_NUMBER = "5548984640096";

// 1. Configura automaticamente todos os botões com a classe .js-whatsapp
document.querySelectorAll(".js-whatsapp").forEach((button) => {
  const customMessage = button.getAttribute("data-msg") || "Olá! Gostaria de mais informações.";
  const encodedMessage = encodeURIComponent(customMessage);
  button.setAttribute("href", `https://wa.me/${5548984640096}?text=${encodedMessage}`);
  button.setAttribute("target", "_blank");
  button.setAttribute("rel", "noopener noreferrer");
});

// 2. Menu Mobile
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Fecha o menu mobile ao clicar em qualquer link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// 3. FAQ (Accordion)
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    faqItems.forEach((el) => {
      el.classList.remove("active");
      el.querySelector("span").textContent = "+";
    });

    if (!isActive) {
      item.classList.add("active");
      question.querySelector("span").textContent = "−";
    }
  });
});

// 4. Botão flutuante de WhatsApp ao rolar a página
const whatsappFloat = document.getElementById("whatsappFloat");

window.addEventListener("scroll", () => {
  if (window.scrollY > 320) {
    whatsappFloat.classList.add("visible");
  } else {
    whatsappFloat.classList.remove("visible");
  }
});