const header = document.querySelector('.site-header');

// ============================================
// SKIP LINKS — gestion du focus
// ============================================
// Sans ça, l'activation d'un lien d'évitement scrolle bien jusqu'à la cible
// mais ne déplace pas le focus clavier dessus (main/nav ne sont pas
// focusables par défaut). On rend la cible focusable au moment du clic,
// sans toucher au HTML ni à l'ordre de tabulation habituel.
document.querySelectorAll('.skip-link').forEach((link) => {
  link.addEventListener('click', () => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;

    target.setAttribute('tabindex', '-1');
    target.focus();

    // On retire tabindex après le blur pour ne pas laisser une trace
    // permanente dans le DOM (propre, mais pas obligatoire)
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  });
});

function updateHeaderHeight() {
  if (!header) return;
  document.documentElement.style.setProperty(
    '--header-height',
    `${header.getBoundingClientRect().height}px`
  );
}

if (header) {
  updateHeaderHeight();
  window.addEventListener('resize', updateHeaderHeight);

  if ('ResizeObserver' in window) {
    new ResizeObserver(updateHeaderHeight).observe(header);
  }
}

function scrollFocusIntoView(element) {
  element.scrollIntoView({ block: 'nearest' });
}

function updatePanelTabbability(panel, isExpanded) {
  panel.querySelectorAll('a, button, input, select, textarea').forEach((element) => {
    if (isExpanded) {
      element.removeAttribute('tabindex');
    } else {
      element.setAttribute('tabindex', '-1');
    }
  });
}

function openAccordion(trigger, panel) {
  trigger.setAttribute('aria-expanded', 'true');
  panel.hidden = false;
  updatePanelTabbability(panel, true);
}

function closeAccordion(trigger, panel) {
  trigger.setAttribute('aria-expanded', 'false');
  panel.hidden = true;
  updatePanelTabbability(panel, false);
}

function toggleAccordion(trigger) {
  const panel = document.getElementById(trigger.getAttribute('aria-controls'));
  if (!panel) return;

  const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
  if (isExpanded) {
    closeAccordion(trigger, panel);
  } else {
    openAccordion(trigger, panel);
  }
}

document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => toggleAccordion(trigger));
  trigger.addEventListener('focus', () => scrollFocusIntoView(trigger));
});

document.querySelectorAll('.accordion-panel').forEach((panel) => {
  updatePanelTabbability(panel, !panel.hidden);
});

document.querySelectorAll('.faq-cta a, .services-cta a').forEach((link) => {
  link.addEventListener('focus', () => scrollFocusIntoView(link));
});
