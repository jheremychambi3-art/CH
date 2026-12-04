/* ==========================================================================
   CH — Interactive Experience Controller
   Handles: ES/EN i18n, Sticky Navbar & Scroll Spy, Storytelling Timeline,
            Packaging Hotspots, Second Life Tabs + Laser SVGs, Oil Uses,
            B2B Accordion, Real-Time Validation, Newsletter, & Legal Modals
   ========================================================================== */

(() => {
  'use strict';

  // State
  const state = {
    lang: 'es',
    storyIndex: 0,
    hotspotIndex: 0,
    secondLifeKey: 'organizer',
    useKey: 'cold',
    activeModal: null
  };

  // Bespoke Laser-Engraved Architectural SVGs for "Dale una Segunda Vida"
  const SECOND_LIFE_SVGS = {
    organizer: `
      <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M96 36 C96 14, 144 14, 144 36" stroke="#4B3621" stroke-width="3" stroke-dasharray="4 3" stroke-linecap="round"/>
        <rect x="64" y="42" width="112" height="136" rx="6" fill="#FAF8F5" fill-opacity="0.6" stroke="#4B3621" stroke-width="2.2"/>
        <line x1="64" y1="98" x2="176" y2="98" stroke="#4B3621" stroke-width="1.8"/>
        <line x1="120" y1="42" x2="120" y2="98" stroke="#4B3621" stroke-width="1.8"/>
        <!-- Pens & Notebook -->
        <path d="M84 68 L84 26 L90 20 L96 26 L96 68" stroke="#2B463C" stroke-width="2" fill="#E5EEEA"/>
        <line x1="104" y1="68" x2="108" y2="30" stroke="#4B3621" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="132" y="54" width="32" height="44" rx="2" fill="#DEC6A2" stroke="#4B3621" stroke-width="1.8"/>
        <line x1="138" y1="66" x2="158" y2="66" stroke="#4B3621" stroke-width="1.4"/>
        <line x1="138" y1="74" x2="154" y2="74" stroke="#4B3621" stroke-width="1.4"/>
        <!-- Engraved CH monogram -->
        <text x="120" y="146" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="28" font-weight="700" fill="#4B3621">CH</text>
      </svg>`,
    gourmet: `
      <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M98 32 C98 12, 142 12, 142 32" stroke="#4B3621" stroke-width="3" stroke-dasharray="4 3" stroke-linecap="round"/>
        <rect x="74" y="38" width="92" height="142" rx="6" fill="#FAF8F5" fill-opacity="0.55" stroke="#4B3621" stroke-width="2.2"/>
        <!-- Internal wooden lock -->
        <rect x="76" y="72" width="26" height="14" fill="#DEC6A2" stroke="#4B3621" stroke-width="1.6"/>
        <rect x="138" y="72" width="26" height="14" fill="#DEC6A2" stroke="#4B3621" stroke-width="1.6"/>
        <!-- Bottle Silhouette -->
        <path d="M112 52 H128 V78 C136 86, 138 96, 138 112 V166 H102 V112 C102 96, 104 86, 112 78 Z" fill="#2B463C" fill-opacity="0.88" stroke="#4B3621" stroke-width="2"/>
        <rect x="108" y="108" width="24" height="32" rx="2" fill="#FAF8F5" stroke="#4B3621" stroke-width="1.2"/>
        <text x="120" y="128" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="13" font-weight="700" fill="#4B3621">CH</text>
        <rect x="86" y="166" width="68" height="10" fill="#DEC6A2" stroke="#4B3621" stroke-width="1.6"/>
      </svg>`,
    planter: `
      <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M94 56 C94 22, 146 22, 146 56" stroke="#4B3621" stroke-width="2.8" stroke-dasharray="4 3" stroke-linecap="round"/>
        <!-- Botanical leaves growing out -->
        <path d="M120 90 C120 66, 102 52, 86 58 C88 76, 104 88, 120 90 Z" fill="#2B463C" fill-opacity="0.82" stroke="#4B3621" stroke-width="1.8"/>
        <path d="M120 90 C120 60, 138 44, 158 52 C154 74, 138 86, 120 90 Z" fill="#2B463C" fill-opacity="0.92" stroke="#4B3621" stroke-width="1.8"/>
        <path d="M120 90 C114 68, 118 46, 124 38 C130 50, 128 72, 120 90 Z" fill="#3E6B5A" stroke="#4B3621" stroke-width="1.6"/>
        <!-- Pine Box Base -->
        <rect x="66" y="88" width="108" height="90" rx="6" fill="#FAF8F5" fill-opacity="0.65" stroke="#4B3621" stroke-width="2.2"/>
        <line x1="66" y1="106" x2="174" y2="106" stroke="#4B3621" stroke-width="1.4" stroke-dasharray="3 3"/>
        <circle cx="120" cy="142" r="20" stroke="#4B3621" stroke-width="1.6"/>
        <text x="120" y="148" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="18" font-weight="700" fill="#4B3621">CH</text>
      </svg>`,
    keepsake: `
      <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Horizontal Keepsake Chest with sliding lid slightly open -->
        <rect x="42" y="76" width="144" height="84" rx="6" fill="#FAF8F5" fill-opacity="0.68" stroke="#4B3621" stroke-width="2.2"/>
        <path d="M52 76 L68 50 H198 L186 76 Z" fill="#DEC6A2" stroke="#4B3621" stroke-width="2"/>
        <!-- Envelopes / Photos inside -->
        <rect x="74" y="60" width="44" height="16" rx="2" fill="#FAF8F5" stroke="#2B463C" stroke-width="1.6"/>
        <path d="M74 60 L96 70 L118 60" stroke="#2B463C" stroke-width="1.4"/>
        <!-- Engraved Emblem -->
        <rect x="62" y="94" width="104" height="48" rx="4" stroke="#4B3621" stroke-width="1.4" stroke-dasharray="3 3"/>
        <text x="114" y="124" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="24" font-weight="700" fill="#4B3621">CH</text>
        <circle cx="152" cy="118" r="5" fill="#2B463C"/>
      </svg>`
  };

  // Helpers
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function getTranslation(path, lang = state.lang) {
    const dict = window.CH_TRANSLATIONS?.[lang] || window.CH_TRANSLATIONS.es;
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), dict);
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    const toastMsg = $('#toastMsg');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 4500);
  }

  /* ========================================================================
     1. LANGUAGE SWITCHER (ES | EN)
     ======================================================================== */
  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'es';
    document.documentElement.lang = state.lang;

    // Toggle active buttons
    $$('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Update plain text elements
    $$('[data-i18n]').forEach((el) => {
      const value = getTranslation(el.dataset.i18n);
      if (typeof value === 'string') {
        if (value.includes('\n')) {
          el.innerHTML = value.replace(/\n/g, '<br>');
        } else {
          el.textContent = value;
        }
      }
    });

    // Update rich HTML elements
    $$('[data-i18n-html]').forEach((el) => {
      const value = getTranslation(el.dataset.i18nHtml);
      if (typeof value === 'string') {
        el.innerHTML = value;
      }
    });

    // Update input placeholders
    $$('[data-i18n-placeholder]').forEach((el) => {
      const value = getTranslation(el.dataset.i18nPlaceholder);
      if (typeof value === 'string') {
        el.setAttribute('placeholder', value);
      }
    });

    // Re-render dynamic interactive widgets in the chosen language
    renderStoryStep(state.storyIndex);
    renderHotspot(state.hotspotIndex);
    renderSecondLife(state.secondLifeKey);
    renderOilUse(state.useKey);
    updateClaimsDate();
  }

  function initLanguageSwitcher() {
    $$('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.dataset.lang);
      });
    });
  }

  /* ========================================================================
     2. STICKY NAVBAR, MOBILE DRAWER & SCROLL SPY
     ======================================================================== */
  function initNavbar() {
    const navbar = $('#navbar');
    const navToggle = $('#navToggle');
    const mobileMenu = $('#mobileMenu');

    const onScroll = () => {
      if (navbar) {
        navbar.classList.toggle('is-scrolled', window.scrollY > 24);
      }
      updateScrollSpy();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (navToggle && mobileMenu) {
      navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        mobileMenu.hidden = expanded;
      });

      $$('a', mobileMenu).forEach((link) => {
        link.addEventListener('click', () => {
          navToggle.setAttribute('aria-expanded', 'false');
          mobileMenu.hidden = true;
        });
      });
    }

    // Prefill contact reason when clicking CTA buttons
    $$('[data-prefill-reason]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const select = $('#contactReason');
        if (select) {
          select.value = trigger.dataset.prefillReason;
          validateField(select);
        }
      });
    });
  }

  function updateScrollSpy() {
    const sections = ['historia', 'empaque', 'nosotros', 'equipo', 'contacto'];
    const scrollPos = window.scrollY + 140;
    let current = '';

    for (const id of sections) {
      const sec = document.getElementById(id);
      if (sec && sec.offsetTop <= scrollPos) {
        current = id;
      }
    }

    $$('.nav-link').forEach((link) => {
      const hrefId = (link.getAttribute('href') || '').replace('#', '');
      link.classList.toggle('is-active', hrefId === current);
    });
  }

  /* ========================================================================
     3. SCROLL REVEAL OBSERVER
     ======================================================================== */
  function initScrollReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     4. INTERACTIVE STORYTELLING TIMELINE (CLICK + BUTTONS + SWIPE)
     ======================================================================== */
  function renderStoryStep(index) {
    const steps = getTranslation('story.steps');
    if (!Array.isArray(steps) || !steps.length) return;

    const safeIndex = (index + steps.length) % steps.length;
    state.storyIndex = safeIndex;
    const data = steps[safeIndex];

    const badge = $('#storyBadge');
    const counter = $('#storyCounter');
    const heading = $('#storyHeading');
    const quote = $('#storyQuote');
    const pillarText = $('#storyPillarText');
    const progress = $('#storyProgress');

    if (badge) badge.textContent = data.badge;
    if (counter) counter.textContent = `0${safeIndex + 1} / 0${steps.length}`;
    if (heading) heading.textContent = data.heading;
    if (quote) quote.textContent = data.quote;
    if (pillarText) pillarText.textContent = data.pillar;
    if (progress) progress.style.width = `${(safeIndex / (steps.length - 1)) * 100}%`;

    $$('[data-story-step]').forEach((btn) => {
      const btnIdx = Number(btn.dataset.storyStep);
      btn.classList.toggle('is-active', btnIdx === safeIndex);
      btn.classList.toggle('is-completed', btnIdx < safeIndex);
      btn.setAttribute('aria-selected', String(btnIdx === safeIndex));
    });
  }

  function initStoryTimeline() {
    $$('[data-story-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderStoryStep(Number(btn.dataset.storyStep));
      });
    });

    const prev = $('#storyPrev');
    const next = $('#storyNext');
    if (prev) prev.addEventListener('click', () => renderStoryStep(state.storyIndex - 1));
    if (next) next.addEventListener('click', () => renderStoryStep(state.storyIndex + 1));

    // Touch swipe support on story card
    const card = $('#storyCard');
    if (card) {
      let touchStartX = 0;
      card.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      card.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          renderStoryStep(diff < 0 ? state.storyIndex + 1 : state.storyIndex - 1);
        }
      }, { passive: true });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') renderStoryStep(state.storyIndex + 1);
        if (e.key === 'ArrowLeft') renderStoryStep(state.storyIndex - 1);
      });
    }
  }

  /* ========================================================================
     5. PACKAGING INTERACTIVE HOTSPOTS
     ======================================================================== */
  function renderHotspot(index) {
    const items = getTranslation('packaging.hotspots');
    if (!Array.isArray(items) || !items[index]) return;

    state.hotspotIndex = index;
    const item = items[index];

    const badge = $('#hotspotBadge');
    const spec = $('#hotspotSpec');
    const title = $('#hotspotTitle');
    const desc = $('#hotspotDesc');
    const checks = $('#hotspotChecks');

    if (badge) badge.textContent = item.badge;
    if (spec) spec.textContent = item.spec;
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.desc;
    if (checks) {
      checks.innerHTML = item.checks.map((line) => `<li>${line}</li>`).join('');
    }

    $$('.hotspot').forEach((dot) => {
      const active = Number(dot.dataset.hotspot) === index;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });

    $$('.hotspot-pill').forEach((pill) => {
      const active = Number(pill.dataset.hotspot) === index;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-selected', String(active));
    });
  }

  function initHotspots() {
    $$('[data-hotspot]').forEach((el) => {
      el.addEventListener('click', () => {
        renderHotspot(Number(el.dataset.hotspot));
      });
    });
  }

  /* ========================================================================
     6. "DALE UNA SEGUNDA VIDA A TU CAJA CH" WIDGET
     ======================================================================== */
  function renderSecondLife(key) {
    const items = getTranslation('secondLife.items');
    if (!items || !items[key]) return;

    state.secondLifeKey = key;
    const item = items[key];

    const ill = $('#slIllustration');
    const tag = $('#slTag');
    const impact = $('#slImpact');
    const heading = $('#slHeading');
    const desc = $('#slDesc');
    const tip = $('#slTip');

    if (ill) ill.innerHTML = SECOND_LIFE_SVGS[key] || '';
    if (tag) tag.textContent = item.tag;
    if (impact) impact.textContent = item.impact;
    if (heading) heading.textContent = item.heading;
    if (desc) desc.textContent = item.desc;
    if (tip) tip.textContent = item.tip;

    $$('.sl-tab').forEach((tab) => {
      const active = tab.dataset.sl === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  function initSecondLife() {
    $$('.sl-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        renderSecondLife(tab.dataset.sl);
      });
    });
  }

  /* ========================================================================
     7. OIL USES SELECTOR & B2B TECHNICAL ACCORDION
     ======================================================================== */
  function renderOilUse(key) {
    const modes = getTranslation('uses.modes');
    if (!modes || !modes[key]) return;

    state.useKey = key;
    const mode = modes[key];

    const badge = $('#useBadge');
    const heading = $('#useHeading');
    const desc = $('#useDesc');
    const tags = $('#useTags');

    if (badge) badge.textContent = mode.badge;
    if (heading) heading.textContent = mode.heading;
    if (desc) desc.textContent = mode.desc;
    if (tags) {
      tags.innerHTML = mode.tags.map((t) => `<span>${t}</span>`).join('');
    }

    $$('.use-btn').forEach((btn) => {
      const active = btn.dataset.use === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function initUsesAndAccordion() {
    $$('.use-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderOilUse(btn.dataset.use);
      });
    });

    $$('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const isOpen = item.classList.contains('is-open');

        $$('.accordion-item').forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = $('.accordion-trigger', other);
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ========================================================================
     8. REAL-TIME FORM VALIDATION, CONTACT FORM & NEWSLETTER
     ======================================================================== */
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateField(field) {
    const group = field.closest('.form-group');
    const errorEl = group ? $('.field-error', group) : null;
    const value = field.value.trim();
    let errorMsg = '';

    if (field.id === 'contactName') {
      if (!value) errorMsg = getTranslation('form.errRequired');
      else if (value.length < 2) errorMsg = getTranslation('form.errName');
    } else if (field.id === 'contactEmail') {
      if (!value) errorMsg = getTranslation('form.errRequired');
      else if (!EMAIL_REGEX.test(value)) errorMsg = getTranslation('form.errEmail');
    } else if (field.id === 'contactPhone') {
      const digits = value.replace(/\D/g, '');
      if (!value) errorMsg = getTranslation('form.errRequired');
      else if (digits.length < 7) errorMsg = getTranslation('form.errPhone');
    } else if (field.id === 'contactReason') {
      if (!value) errorMsg = getTranslation('form.errReason');
    } else if (field.id === 'contactMessage') {
      if (!value) errorMsg = getTranslation('form.errRequired');
      else if (value.length < 10) errorMsg = getTranslation('form.errMessage');
    }

    if (group) {
      group.classList.toggle('is-invalid', Boolean(errorMsg));
      group.classList.toggle('is-valid', !errorMsg && value.length > 0);
    }
    if (errorEl) {
      errorEl.textContent = errorMsg;
    }

    return !errorMsg;
  }

  function generateCode(prefix) {
    const year = new Date().getFullYear();
    const num = String(Math.floor(10000 + Math.random() * 89999));
    return `${prefix}-${year}-${num}`;
  }

  function initForms() {
    // Contact Form
    const contactForm = $('#contactForm');
    const confirmation = $('#contactConfirmation');
    const confirmSummary = $('#confirmSummary');
    const confirmCode = $('#confirmCode');
    const resetBtn = $('#resetContactForm');

    if (contactForm) {
      const fields = ['#contactName', '#contactEmail', '#contactPhone', '#contactReason', '#contactMessage']
        .map((id) => $(id))
        .filter(Boolean);

      fields.forEach((field) => {
        field.addEventListener('input', () => validateField(field));
        field.addEventListener('blur', () => validateField(field));
        field.addEventListener('change', () => validateField(field));
      });

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const allValid = fields.map((f) => validateField(f)).every(Boolean);
        if (!allValid) {
          const firstInvalid = fields.find((f) => f.closest('.form-group')?.classList.contains('is-invalid'));
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        const code = generateCode('CH-INQ');
        const name = $('#contactName').value.trim();
        const reason = $('#contactReason').value;

        if (confirmCode) confirmCode.textContent = code;
        if (confirmSummary) {
          confirmSummary.textContent =
            state.lang === 'en'
              ? `Thank you, ${name}. Our team has received your "${reason}" inquiry and will reach out shortly.`
              : `Gracias, ${name}. Nuestro equipo recibió tu solicitud de "${reason}" y se comunicará contigo muy pronto.`;
        }

        contactForm.hidden = true;
        if (confirmation) confirmation.hidden = false;
        showToast(getTranslation('form.toastSuccess'));
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          contactForm.reset();
          fields.forEach((f) => {
            const g = f.closest('.form-group');
            if (g) {
              g.classList.remove('is-valid', 'is-invalid');
              const err = $('.field-error', g);
              if (err) err.textContent = '';
            }
          });
          if (confirmation) confirmation.hidden = true;
          contactForm.hidden = false;
        });
      }
    }

    // Newsletter Form
    const newsletterForm = $('#newsletterForm');
    const newsletterInput = $('#newsletterEmail');
    const newsletterFeedback = $('#newsletterFeedback');

    if (newsletterForm && newsletterInput && newsletterFeedback) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = newsletterInput.value.trim();
        if (!EMAIL_REGEX.test(val)) {
          newsletterFeedback.textContent = getTranslation('newsletter.error');
          newsletterFeedback.className = 'field-feedback is-error';
          newsletterInput.focus();
          return;
        }

        newsletterFeedback.textContent = getTranslation('newsletter.success');
        newsletterFeedback.className = 'field-feedback is-success';
        newsletterForm.reset();
        showToast(getTranslation('newsletter.success'));
      });
    }

    // B2B Tech Sheet Modal Quick Request Form
    const techForm = $('#techRequestForm');
    if (techForm) {
      techForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const company = $('#techCompany');
        const email = $('#techEmail');
        if (!company.value.trim() || !EMAIL_REGEX.test(email.value.trim())) {
          if (!company.value.trim()) company.focus();
          else email.focus();
          return;
        }
        techForm.reset();
        closeModal();
        showToast(getTranslation('b2b.dossierSuccess'));
      });
    }

    const jumpBtn = $('#jumpToB2BContact');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        closeModal();
        const select = $('#contactReason');
        if (select) {
          select.value = 'Exportación B2B';
          validateField(select);
        }
        const contactSec = document.getElementById('contacto');
        if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  /* ========================================================================
     9. ACCESSIBLE MODALS & LIBRO DE RECLAMACIONES (INDECOPI PERÚ)
     ======================================================================== */
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    if (state.activeModal) closeModal();

    modal.hidden = false;
    state.activeModal = modal;
    document.body.style.overflow = 'hidden';

    const closeBtn = $('.modal-close', modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!state.activeModal) return;
    state.activeModal.hidden = true;
    state.activeModal = null;
    document.body.style.overflow = '';
  }

  function updateClaimsDate() {
    const el = $('#claimsCurrentDate');
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleDateString(state.lang === 'en' ? 'en-US' : 'es-PE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  function initModalsAndClaimsBook() {
    $$('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.openModal));
    });

    $$('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeModal);
    });

    $$('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.activeModal) closeModal();
    });

    updateClaimsDate();

    // Libro de Reclamaciones Submission
    const claimsForm = $('#claimsForm');
    const claimsReceipt = $('#claimsReceipt');
    const claimsCodeOutput = $('#claimsCodeOutput');
    const claimsReceiptDetails = $('#claimsReceiptDetails');
    const copyBtn = $('#copyClaimCode');
    const newClaimBtn = $('#newClaimBtn');

    if (claimsForm) {
      claimsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const requiredIds = [
          '#claimsName',
          '#claimsDocNum',
          '#claimsEmail',
          '#claimsPhone',
          '#claimsAddress',
          '#claimsGoodDesc',
          '#claimsDetail',
          '#claimsRequest'
        ];

        for (const id of requiredIds) {
          const input = $(id);
          if (!input || !input.value.trim()) {
            input?.focus();
            return;
          }
          if (id === '#claimsEmail' && !EMAIL_REGEX.test(input.value.trim())) {
            input.focus();
            return;
          }
        }

        const code = generateCode('CH-LR');
        const name = $('#claimsName').value.trim();
        const doc = `${$('#claimsDocType').value} ${$('#claimsDocNum').value.trim()}`;
        const kind = $('input[name="claimKind"]:checked')?.value || 'Reclamo';
        const goodType = $('input[name="goodType"]:checked')?.value || 'Producto';
        const goodDesc = $('#claimsGoodDesc').value.trim();
        const dateStr = $('#claimsCurrentDate')?.textContent || '';

        if (claimsCodeOutput) claimsCodeOutput.textContent = code;
        if (claimsReceiptDetails) {
          claimsReceiptDetails.innerHTML = `
            <div><strong>${state.lang === 'en' ? 'Consumer:' : 'Consumidor:'}</strong> ${escapeHtml(name)} (${escapeHtml(doc)})</div>
            <div><strong>${state.lang === 'en' ? 'Date:' : 'Fecha:'}</strong> ${escapeHtml(dateStr)}</div>
            <div><strong>${state.lang === 'en' ? 'Type:' : 'Tipo:'}</strong> ${escapeHtml(kind)} — ${escapeHtml(goodType)}</div>
            <div><strong>${state.lang === 'en' ? 'Item:' : 'Bien:'}</strong> ${escapeHtml(goodDesc)}</div>
          `;
        }

        claimsForm.hidden = true;
        if (claimsReceipt) claimsReceipt.hidden = false;
        showToast(`${getTranslation('claims.registeredToast')}${code}`);
      });

      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const code = claimsCodeOutput?.textContent || '';
          if (navigator.clipboard && code) {
            navigator.clipboard.writeText(code).catch(() => {});
          }
          showToast(getTranslation('claims.copiedToast'));
        });
      }

      if (newClaimBtn) {
        newClaimBtn.addEventListener('click', () => {
          claimsForm.reset();
          if (claimsReceipt) claimsReceipt.hidden = true;
          claimsForm.hidden = false;
        });
      }
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    initNavbar();
    initScrollReveal();
    initStoryTimeline();
    initHotspots();
    initSecondLife();
    initUsesAndAccordion();
    initForms();
    initModalsAndClaimsBook();

    // Initial render in Spanish
    applyLanguage('es');
  });
})();
