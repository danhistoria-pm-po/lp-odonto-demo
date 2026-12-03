document.addEventListener('DOMContentLoaded', () => {
  // Número de WhatsApp utilizado na demonstração (formato DDI + DDD + número)
  const DEMO_WHATSAPP_NUMBER = '5512981411069';

  // 1. Disparo dinâmico de mensagens no WhatsApp
  const waButtons = document.querySelectorAll('.wa-trigger');
  waButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const customMessage =
        btn.getAttribute('data-wa-message') ||
        'Olá! Vi o modelo demonstrativo da Clínica Sorriso Vale e gostaria de conversar.';
      const encodedMessage = encodeURIComponent(customMessage);
      const url = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodedMessage}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });

  // 2. Menu mobile (abrir/fechar)
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 3. Acordeão do FAQ
  const faqButtons = document.querySelectorAll('.faq-btn');
  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const content = item.querySelector('.faq-content');
      const icon = button.querySelector('.faq-icon');
      const isOpen = !content.classList.contains('hidden');

      // Fecha os demais itens para manter a leitura limpa no celular
      document.querySelectorAll('.faq-content').forEach((el) => el.classList.add('hidden'));
      document.querySelectorAll('.faq-icon').forEach((ic) => {
        ic.textContent = '+';
        ic.classList.remove('rotate-45');
      });

      if (!isOpen) {
        content.classList.remove('hidden');
        icon.textContent = '−';
      }
    });
  });
});