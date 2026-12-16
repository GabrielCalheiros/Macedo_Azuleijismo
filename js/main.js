/**
 * Macedo Acabamentos — Interações, Parallax, Portfólio, WhatsApp & Formulário Acessível
 */
(() => {
  'use strict';

  const config = window.MACEDO_CONFIG || {};
  const projects = Array.isArray(window.MACEDO_PROJECTS) ? window.MACEDO_PROJECTS : [];

  const WA_MESSAGES = {
    general:
      'Olá! Conheci a Macedo Acabamentos pelo site e gostaria de conversar sobre um orçamento para meu projeto.',
    portfolio:
      'Olá! Vi um dos projetos da Macedo Acabamentos no site e gostaria de conversar sobre um serviço semelhante.',
    service: (name) =>
      `Olá! Tenho interesse no serviço de ${name} da Macedo Acabamentos e gostaria de conversar sobre um orçamento.`,
  };

  const buildWaUrl = (text) => {
    const num = config.whatsappNumber || '554499716426';
    return `https://wa.me/${encodeURIComponent(num)}?text=${encodeURIComponent(text)}`;
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const enableDialogLightDismissFallback = () => {
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event, dialog) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      });
    });
  };

  const initScrollEffects = () => {
    const header = document.querySelector('.site-header');
    const parallaxEls = [...document.querySelectorAll('[data-parallax]')];
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;

    const update = () => {
      ticking = false;
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 40);
      }

      if (!prefersReduced && parallaxEls.length) {
        const vh = window.innerHeight;
        for (const el of parallaxEls) {
          const speed = Number(el.dataset.parallax) || 0.2;
          const parent = el.parentElement;
          if (!parent) continue;
          const rect = parent.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) continue;
          const centerOffset = rect.top + rect.height / 2 - vh / 2;
          const shift = Math.max(-70, Math.min(70, -centerOffset * speed));
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  };

  const initMobileDrawer = () => {
    const drawer = document.getElementById('mobile-drawer');
    const openBtn = document.getElementById('nav-toggle');
    const closeBtn = document.getElementById('mobile-drawer-close');
    if (!drawer || !openBtn || !closeBtn) return;

    openBtn.addEventListener('click', () => {
      if (drawer.open) return;
      drawer.showModal();
      openBtn.setAttribute('aria-expanded', 'true');
    });

    closeBtn.addEventListener('click', () => {
      if (drawer.open) drawer.close();
    });

    drawer.addEventListener('close', () => {
      openBtn.setAttribute('aria-expanded', 'false');
    });

    drawer.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        if (drawer.open) drawer.close();
      });
    });
  };

  const initPortfolio = () => {
    const grid = document.getElementById('portfolio-grid');
    const filterBar = document.getElementById('portfolio-filters');
    const countEl = document.getElementById('portfolio-count');
    const dialog = document.getElementById('project-dialog');

    if (!grid || !filterBar || !dialog) return;

    let activeFilter = 'todos';
    let currentList = [...projects];
    let currentIndex = 0;

    const categories = [
      { slug: 'todos', label: 'Todos' },
      { slug: 'cozinhas', label: 'Cozinhas' },
      { slug: 'banheiros', label: 'Banheiros' },
      { slug: 'gourmet', label: 'Áreas Gourmet' },
      { slug: 'piscinas', label: 'Piscinas' },
      { slug: 'escadas', label: 'Escadas' },
      { slug: 'balcoes', label: 'Balcões e Salas' },
      { slug: 'revestimentos', label: 'Revestimentos Internos' },
    ];

    const renderFilters = () => {
      filterBar.innerHTML = categories
        .map((cat) => {
          const total =
            cat.slug === 'todos'
              ? projects.length
              : projects.filter((p) => p.categorySlug === cat.slug).length;
          if (total === 0) return '';
          const pressed = cat.slug === activeFilter ? 'true' : 'false';
          return `
            <button type="button" class="filter-btn" data-filter="${escapeHtml(cat.slug)}" aria-pressed="${pressed}">
              <span>${escapeHtml(cat.label)}</span>
              <span class="filter-btn__count">(${total})</span>
            </button>
          `;
        })
        .join('');
    };

    const renderGrid = () => {
      currentList =
        activeFilter === 'todos'
          ? [...projects]
          : projects.filter((p) => p.categorySlug === activeFilter);

      if (countEl) {
        const label = currentList.length === 1 ? 'projeto exibido' : 'projetos exibidos';
        countEl.textContent = `${currentList.length} ${label}`;
      }

      const portfolioWaHref = buildWaUrl(WA_MESSAGES.portfolio);
      const htmlParts = [];

      currentList.forEach((project, idx) => {
        const isFeatured = activeFilter === 'todos' && project.featured;
        const cardClass = isFeatured ? 'project-card project-card--featured' : 'project-card';
        const sizes = isFeatured
          ? '(max-width: 1080px) 100vw, 65vw'
          : '(max-width: 820px) 100vw, 48vw';

        htmlParts.push(`
          <article class="${cardClass}">
            <button
              type="button"
              class="project-card__trigger"
              data-project-index="${idx}"
              aria-label="Ampliar e ver detalhes de ${escapeHtml(project.title)}"
            >
              <picture>
                <source
                  type="image/webp"
                  srcset="assets/servicos/optimized/${escapeHtml(project.imageBase)}-800w.webp 800w, assets/servicos/optimized/${escapeHtml(project.imageBase)}.webp 1448w"
                  sizes="${sizes}"
                >
                <img
                  src="assets/servicos/${escapeHtml(project.imageBase)}_better.png"
                  alt="${escapeHtml(project.imageAlt)}"
                  width="1448"
                  height="1086"
                  loading="lazy"
                  decoding="async"
                >
              </picture>
              <span class="project-card__zoom-hint" aria-hidden="true">Ampliar foto</span>
            </button>

            <div class="project-card__content">
              <div class="project-card__meta">
                <span>${escapeHtml(project.category)}</span>
              </div>
              <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
              <p class="project-card__summary">${escapeHtml(project.summary)}</p>
              <p class="project-card__detail-note">${escapeHtml(project.detailNote)}</p>

              <div class="project-card__tags" aria-label="Serviços">
                ${project.services.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}
              </div>

              <div class="project-card__footer">
                <button
                  type="button"
                  class="btn btn--ghost"
                  data-project-index="${idx}"
                >
                  Ver projeto
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>
                  </svg>
                </button>
              </div>
            </div>
          </article>
        `);

        // Inserir CTA contextual discreto após o 3º projeto quando exibindo o portfólio completo
        if (idx === 2 && currentList.length > 3) {
          htmlParts.push(`
            <div class="portfolio-cta-strip">
              <p>Gostou deste acabamento? Converse conosco sobre seu projeto.</p>
              <a href="${portfolioWaHref}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
                Conversar pelo WhatsApp
              </a>
            </div>
          `);
        }
      });

      grid.innerHTML = htmlParts.join('');
    };

    const dialogEls = {
      counter: document.getElementById('dialog-counter'),
      media: document.querySelector('.project-dialog__media'),
      picture: document.getElementById('dialog-picture'),
      category: document.getElementById('dialog-category'),
      title: document.getElementById('project-dialog-title'),
      details: document.getElementById('dialog-details'),
      services: document.getElementById('dialog-services'),
      highlights: document.getElementById('dialog-highlights'),
      prevBtn: document.getElementById('dialog-prev'),
      nextBtn: document.getElementById('dialog-next'),
      closeBtn: document.getElementById('dialog-close'),
      quoteBtn: document.getElementById('dialog-quote-btn'),
    };

    const setDialogPhoto = (base, alt) => {
      dialogEls.picture.innerHTML = `
        <source type="image/webp" srcset="assets/servicos/optimized/${escapeHtml(base)}.webp">
        <img
          src="assets/servicos/${escapeHtml(base)}_better.png"
          alt="${escapeHtml(alt)}"
          width="1448"
          height="1086"
          decoding="async"
        >
      `;
    };

    const populateDialog = (index) => {
      if (!currentList.length) return;
      currentIndex = (index + currentList.length) % currentList.length;
      const project = currentList[currentIndex];
      const photos = Array.isArray(project.gallery) && project.gallery.length
        ? project.gallery
        : [{ base: project.imageBase, alt: project.imageAlt }];

      dialogEls.counter.textContent = `Projeto ${String(currentIndex + 1).padStart(2, '0')} / ${String(currentList.length).padStart(2, '0')}`;
      dialogEls.category.textContent = project.category;
      dialogEls.title.textContent = project.title;
      dialogEls.details.textContent = project.details;

      setDialogPhoto(photos[0].base, photos[0].alt);

      const oldThumbs = dialogEls.media?.querySelector('.project-dialog__thumbs');
      if (oldThumbs) oldThumbs.remove();

      if (dialogEls.media && photos.length > 1) {
        const thumbs = document.createElement('div');
        thumbs.className = 'project-dialog__thumbs';
        thumbs.setAttribute('role', 'group');
        thumbs.setAttribute('aria-label', 'Ângulos deste projeto');
        thumbs.innerHTML = photos
          .map(
            (ph, i) => `
              <button type="button" class="project-dialog__thumb" data-photo-idx="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-label="Ver foto ${i + 1} de ${escapeHtml(project.title)}">
                <img src="assets/servicos/optimized/${escapeHtml(ph.base)}-800w.webp" alt="" width="120" height="90" loading="lazy">
              </button>
            `
          )
          .join('');
        thumbs.addEventListener('click', (e) => {
          const btn = e.target.closest('button[data-photo-idx]');
          if (!btn) return;
          const ph = photos[Number(btn.dataset.photoIdx)];
          if (!ph) return;
          setDialogPhoto(ph.base, ph.alt);
          thumbs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        });
        dialogEls.media.appendChild(thumbs);
      }

      dialogEls.services.innerHTML = project.services
        .map((s) => `<span class="tag">${escapeHtml(s)}</span>`)
        .join('');

      dialogEls.highlights.innerHTML = project.highlights
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('');

      dialogEls.quoteBtn.href = buildWaUrl(
        `Olá! Vi o projeto "${project.title}" no site da Macedo Acabamentos e gostaria de conversar sobre um serviço semelhante.`
      );
    };

    const openProjectModal = (index) => {
      populateDialog(index);
      if (!dialog.open) {
        dialog.showModal();
      }
    };

    filterBar.addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-filter]');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderGrid();
    });

    grid.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-project-index]');
      if (!trigger) return;
      const idx = Number(trigger.dataset.projectIndex);
      if (!Number.isNaN(idx)) openProjectModal(idx);
    });

    dialogEls.prevBtn?.addEventListener('click', () => populateDialog(currentIndex - 1));
    dialogEls.nextBtn?.addEventListener('click', () => populateDialog(currentIndex + 1));
    dialogEls.closeBtn?.addEventListener('click', () => dialog.close());

    dialog.addEventListener('keydown', (event) => {
      if (!dialog.open) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        populateDialog(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        populateDialog(currentIndex + 1);
      }
    });

    renderFilters();
    renderGrid();
  };

  const initContactChannels = () => {
    const whatsappSlot = document.getElementById('contact-whatsapp-slot');
    const heroWhatsappBtn = document.getElementById('hero-whatsapp-cta');
    const headerWhatsappBtn = document.getElementById('header-whatsapp-cta');
    const floatWhatsappBtn = document.getElementById('whatsapp-float');
    const footerContactList = document.getElementById('footer-contact-list');

    const generalWaUrl = buildWaUrl(WA_MESSAGES.general);

    [heroWhatsappBtn, headerWhatsappBtn, floatWhatsappBtn].forEach((btn) => {
      if (!btn) return;
      btn.href = generalWaUrl;
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
    });

    document.querySelectorAll('[data-wa-service]').forEach((link) => {
      link.href = buildWaUrl(WA_MESSAGES.service(link.dataset.waService));
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });

    document.querySelectorAll('[data-wa-portfolio]').forEach((link) => {
      link.href = buildWaUrl(WA_MESSAGES.portfolio);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });

    if (whatsappSlot && config.phoneDisplay) {
      whatsappSlot.innerHTML = `
        <span class="contact-info__value">${escapeHtml(config.phoneDisplay)}</span>
        <div style="margin-top: 0.4rem;">
          <a href="${generalWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
            Conversar pelo WhatsApp
          </a>
        </div>
      `;
    }

    if (footerContactList && config.phoneDisplay) {
      const li = document.createElement('li');
      li.innerHTML = `<a href="${generalWaUrl}" target="_blank" rel="noopener noreferrer">WhatsApp: ${escapeHtml(config.phoneDisplay)}</a>`;
      footerContactList.prepend(li);
    }
  };

  const initQuoteForm = () => {
    const form = document.getElementById('quote-form');
    const resultBox = document.getElementById('form-result');
    const summaryPre = document.getElementById('form-result-summary');
    const copyBtn = document.getElementById('copy-summary-btn');
    const directSendSlot = document.getElementById('direct-send-slot');
    const copyFeedback = document.getElementById('copy-feedback');

    if (!form) return;

    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.classList.add('visually-hidden');
    document.body.append(announcer);

    let announceTimer;
    let announcedField;
    const flagged = new WeakSet();
    const announced = new WeakSet();
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el) => {
      const errorEl = document.getElementById(el.dataset.error);
      if (!errorEl) return;
      const label = el.labels?.[0] ? `${el.labels[0].textContent.trim()}: ` : '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + errorEl.textContent.replace(/\s+/g, ' ').trim();
      }, 400);
    };

    const syncFieldAria = (el, shouldAnnounce = false) => {
      if (!el.matches?.('input, select, textarea')) return;

      const isInvalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (isInvalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    if (!supportsUserInvalid) {
      const updateFallback = (input) => {
        const valid = input.validity.valid;
        input.classList.toggle('user-invalid-fallback', !valid);
        input.classList.toggle('user-valid-fallback', valid);
        syncFieldAria(input, true);
      };

      form.addEventListener('input', (e) => {
        const el = e.target;
        if (!el.checkValidity) return;
        const st = dirtyState.get(el) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(el, st);
        if (st.blurred) updateFallback(el);
      });

      form.addEventListener(
        'blur',
        (e) => {
          const el = e.target;
          if (!el.checkValidity) return;
          const st = dirtyState.get(el) || { interacted: false, blurred: false };
          st.blurred = true;
          dirtyState.set(el, st);
          if (st.interacted) updateFallback(el);
        },
        true
      );
    }

    form.addEventListener('blur', (e) => syncFieldAria(e.target, true), true);
    form.addEventListener('input', (e) => {
      if (e.target.hasAttribute('aria-invalid')) syncFieldAria(e.target, false);
    });
    form.addEventListener('change', (e) => syncFieldAria(e.target, true), true);
    form.addEventListener(
      'invalid',
      (e) => {
        if (!supportsUserInvalid) {
          e.target.classList.add('user-invalid-fallback');
        }
        announced.add(e.target);
        syncFieldAria(e.target, false);
      },
      true
    );

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const nome = String(data.get('nome') || '').trim();
      const telefone = String(data.get('telefone') || '').trim();
      const servico = String(data.get('servico') || '').trim();
      const cidade = String(data.get('cidade') || '').trim() || config.regionDisplay || 'Maringá — PR';
      const mensagem = String(data.get('mensagem') || '').trim();

      const lines = [
        'SOLICITAÇÃO DE ORÇAMENTO — MACEDO ACABAMENTOS',
        `Nome: ${nome}`,
        `WhatsApp: ${telefone}`,
        `Serviço desejado: ${servico}`,
        `Cidade/Bairro: ${cidade}`,
      ];
      if (mensagem) {
        lines.push(`Descrição do projeto: ${mensagem}`);
      }
      const summaryText = lines.join('\n');

      if (summaryPre) summaryPre.textContent = summaryText;

      if (directSendSlot) {
        directSendSlot.innerHTML = '';
        const waUrl = buildWaUrl(summaryText);
        const waLink = document.createElement('a');
        waLink.href = waUrl;
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        waLink.className = 'btn btn--primary';
        waLink.textContent = 'Abrir no WhatsApp';
        directSendSlot.appendChild(waLink);

        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }

      if (resultBox) {
        resultBox.hidden = false;
        resultBox.focus({ preventScroll: false });
      }
      announcer.textContent = 'Resumo do orçamento preparado para envio no WhatsApp.';
    });

    copyBtn?.addEventListener('click', async () => {
      const text = summaryPre?.textContent || '';
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        if (copyFeedback) copyFeedback.textContent = 'Resumo copiado para a área de transferência.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(summaryPre);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        if (copyFeedback) copyFeedback.textContent = 'Texto selecionado. Pressione Ctrl+C para copiar.';
      }
    });
  };

  const initScrollReveal = () => {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  };

  const initActiveNavHighlight = () => {
    const navLinks = [...document.querySelectorAll('.nav-desktop__link')];
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.setAttribute('aria-current', link.getAttribute('href') === id ? 'true' : 'false');
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  };

  document.addEventListener('DOMContentLoaded', () => {
    enableDialogLightDismissFallback();
    initScrollEffects();
    initMobileDrawer();
    initPortfolio();
    initContactChannels();
    initQuoteForm();
    initScrollReveal();
    initActiveNavHighlight();
  });
})();
