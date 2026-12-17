document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // NAVBAR: SOMBREAMENTO AO ROLAR
  // ==========================================================================
  const navbar = document.getElementById('navbar');

  const handleNavbarScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };

  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // ==========================================================================
  // MENU MOBILE (HAMBÚRGUER)
  // ==========================================================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navItems = document.querySelectorAll('.nav-link, .btn-nav-mobile');

  if (mobileToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
    };

    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Fecha o menu ao clicar em qualquer link
    navItems.forEach(item => item.addEventListener('click', closeMenu));

    // Fecha o menu com a tecla Esc
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        closeMenu();
      }
    });
  }

  // ==========================================================================
  // LINK ATIVO NO MENU CONFORME A SEÇÃO VISÍVEL
  // ==========================================================================
  const sections = document.querySelectorAll('section[id]');
  const menuLinks = document.querySelectorAll('.nav-link');

  if (sections.length && menuLinks.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          menuLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(section => spy.observe(section));
  }

  // ==========================================================================
  // ANIMAÇÃO DAS BARRAS DE HABILIDADES AO ROLAR A PÁGINA
  // ==========================================================================
  const progressBars = document.querySelectorAll('.progress-fill');
  const skillsSection = document.getElementById('habilidades');

  const animateSkills = () => {
    progressBars.forEach(bar => {
      const targetWidth = bar.getAttribute('data-width');
      if (targetWidth) {
        bar.style.width = targetWidth;
      }
    });
  };

  if (skillsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkills();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    observer.observe(skillsSection);
  } else {
    animateSkills();
  }

  // ==========================================================================
  // MÁSCARA DO CAMPO DE WHATSAPP: (00) 00000-0000
  // ==========================================================================
  const whatsappInput = document.getElementById('whatsapp');

  if (whatsappInput) {
    whatsappInput.addEventListener('input', () => {
      let v = whatsappInput.value.replace(/\D/g, '').slice(0, 11);

      if (v.length > 6) {
        const split = v.length > 10 ? 7 : 6;
        v = `(${v.slice(0, 2)}) ${v.slice(2, split)}-${v.slice(split)}`;
      } else if (v.length > 2) {
        v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
      } else if (v.length > 0) {
        v = `(${v}`;
      }

      whatsappInput.value = v;
    });
  }

  // ==========================================================================
  // ENVIO DO FORMULÁRIO DIRETO PARA O WHATSAPP
  // ==========================================================================
  const whatsappForm = document.getElementById('whatsapp-form');
  const meuNumeroWhatsApp = '5519991501601'; // (19) 99150-1601

  if (whatsappForm) {
    whatsappForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const whatsappCliente = document.getElementById('whatsapp').value.trim();
      const tipoProjeto = document.getElementById('tipo').value;
      const descricao = document.getElementById('descricao').value.trim();

      const mensagem =
        `Olá Davi! Vim pelo seu site e gostaria de conversar sobre um projeto.\n\n` +
        `*Nome:* ${nome}\n` +
        `*E-mail:* ${email}\n` +
        `*WhatsApp:* ${whatsappCliente}\n` +
        `*Tipo de projeto:* ${tipoProjeto}\n` +
        `*Descrição da ideia:* ${descricao}`;

      const urlWhatsApp = `https://wa.me/${meuNumeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

      window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
    });
  }
});