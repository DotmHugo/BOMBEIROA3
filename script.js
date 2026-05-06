document.addEventListener("DOMContentLoaded", () => {
  const btnMenu = document.querySelector(".menu-btn");
  const menuUl = document.querySelector("#menu ul");
  const header = document.querySelector(".header");
  const whatsappBtn = document.querySelector(".whatsapp-float");
  const prevencaoCard = document.querySelector("#prevenção");

  // Botão WhatsApp: aparece após rolar 300px
  if (whatsappBtn) {
    whatsappBtn.style.display = "none";
    window.addEventListener("scroll", () => {
      whatsappBtn.style.display = window.scrollY > 300 ? "flex" : "none";
    });
  }

  // Card de prevenção (mantido do original)
  if (prevencaoCard) {
    prevencaoCard.addEventListener("click", () => {
      alert("clicou!");
    });
  }

  // Menu mobile toggle
  if (btnMenu && menuUl) {
    btnMenu.addEventListener("click", () => {
      const isActive = menuUl.classList.toggle("active");
      btnMenu.setAttribute("aria-expanded", String(isActive));
      const icon = btnMenu.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars", !isActive);
        icon.classList.toggle("fa-times", isActive);
      }
    });
  }

  // Header: fundo sólido ao rolar
  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }
  });

  // Fechar menu ao clicar em links
  document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => {
      if (menuUl) menuUl.classList.remove("active");
      if (btnMenu) {
        btnMenu.setAttribute("aria-expanded", "false");
        const icon = btnMenu.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-times");
        }
      }
    });
  });

  // Animação de entrada com IntersectionObserver
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger suave para elementos múltiplos
          const delay = i * 60;
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => observer.observe(el));
  } else {
    // Fallback para navegadores sem suporte
    reveals.forEach(el => el.classList.add("visible"));
  }
});
