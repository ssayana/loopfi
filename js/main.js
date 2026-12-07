/* ==========================================================================
   LoopFI Innovation Hub — Shared Navigation, SVG Brand Mark & Interactions
   ========================================================================== */

const LOOPFI_LOGO_SVG = (variant = 'white') => {
  const fill = variant === 'blue' ? '#0966c2' : '#ffffff';
  const maskId = `rocket-cutout-${variant}-${Math.random().toString(36).slice(2, 7)}`;
  return `
  <svg class="brand-logo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 152" role="img" aria-label="LoopFI — Unite. Invest. Succeed.">
    <defs>
      <mask id="${maskId}">
        <rect width="384" height="152" fill="white" />
        <path d="M135 103 C139 97 146 95 152 99 C149 106 142 109 135 103 Z" fill="black" />
        <g transform="translate(167 78) rotate(45)">
          <path d="M0 -24 C8 -14 10 -1 7 12 L-7 12 C-10 -1 -8 -14 0 -24 Z" fill="black" />
          <path d="M-7 4 L-15 15 L-6 13 Z" fill="black" />
          <path d="M7 4 L15 15 L6 13 Z" fill="black" />
          <path d="M-2.5 11 L0 19 L2.5 11 Z" fill="black" />
          <path d="M-5 15 C-5 21 0 28 0 28 C0 28 5 21 5 15 L2 16 L0 22 L-2 16 Z" fill="black" />
          <circle cx="0" cy="-6" r="3.5" fill="white" />
        </g>
      </mask>
    </defs>
    <g fill="${fill}">
      <path d="M14 18 H35 V92 H70 V112 H14 Z" />
      <path fill-rule="evenodd" d="M100 45 A34 34 0 1 0 100 113 A34 34 0 1 0 100 45 Z M100 62 A17 17 0 1 1 100 96 A17 17 0 1 1 100 62 Z" />
      <circle cx="166" cy="79" r="34" mask="url(#${maskId})" />
      <path fill-rule="evenodd" d="M206 46 H226 V48 A34 34 0 1 1 226 110 V142 H206 Z M240 62 A17 17 0 1 0 240 96 A17 17 0 1 0 240 62 Z" />
      <path d="M281 18 H336 V38 H302 V56 H330 V75 H302 V112 H281 Z" />
      <rect x="346" y="18" width="22" height="94" rx="1" />
      <text x="198" y="138" text-anchor="end" font-family="'League Spartan', 'Inter', system-ui, sans-serif" font-weight="800" font-size="16" letter-spacing="0.45">UNITE. INVEST.</text>
      <text x="234" y="138" text-anchor="start" font-family="'League Spartan', 'Inter', system-ui, sans-serif" font-weight="800" font-size="16" letter-spacing="0.45">SUCCEED.</text>
    </g>
  </svg>`;
};

function currentPage() {
  const file = window.location.pathname.split('/').pop() || 'index.html';
  return file === '' ? 'index.html' : file;
}

function renderHeader() {
  const host = document.getElementById('site-header');
  if (!host) return;
  const page = currentPage();
  const isConnect = ['connect.html', 'founders.html', 'investors.html'].includes(page);

  host.className = 'site-header';
  host.innerHTML = `
    <div class="container header-inner">
      <a href="index.html" class="brand-link" aria-label="LoopFI Home">
        ${LOOPFI_LOGO_SVG('white')}
      </a>

      <nav class="nav-desktop" aria-label="Primary">
        <a href="index.html" class="nav-link ${page === 'index.html' ? 'active' : ''}">Home</a>
        <a href="about.html" class="nav-link ${page === 'about.html' ? 'active' : ''}">About Us</a>
        <div class="nav-dropdown" id="connect-dropdown">
          <button type="button" class="nav-dropdown-trigger ${isConnect ? 'active' : ''}" aria-expanded="false">
            Connect
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="nav-dropdown-menu">
            <a href="connect.html" class="nav-dropdown-item ${page === 'connect.html' ? 'active' : ''}">
              <strong>Connect Hub</strong>
              <span>Overview of the LoopFI ecosystem</span>
            </a>
            <a href="investors.html" class="nav-dropdown-item ${page === 'investors.html' ? 'active' : ''}">
              <strong>For Investors</strong>
              <span>Vetted frontier-tech deal flow</span>
            </a>
            <a href="founders.html" class="nav-dropdown-item ${page === 'founders.html' ? 'active' : ''}">
              <strong>For Founders</strong>
              <span>Seed &amp; Pre-Series A capital</span>
            </a>
          </div>
        </div>
        <a href="blog.html" class="nav-link ${page === 'blog.html' ? 'active' : ''}">Blog</a>
        <a href="contact.html" class="nav-link ${page === 'contact.html' ? 'active' : ''}">Contact Us</a>
      </nav>

      <a href="contact.html" class="btn btn-white header-cta">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        Let's Connect!
      </a>

      <button type="button" class="mobile-toggle" id="mobile-toggle" aria-label="Toggle navigation" aria-expanded="false">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
    </div>

    <div class="mobile-drawer" id="mobile-drawer">
      <a href="index.html" class="${page === 'index.html' ? 'active' : ''}">Home</a>
      <a href="about.html" class="${page === 'about.html' ? 'active' : ''}">About Us</a>
      <a href="connect.html" class="${page === 'connect.html' ? 'active' : ''}">Connect Hub</a>
      <a href="investors.html" class="${page === 'investors.html' ? 'active' : ''}">For Investors</a>
      <a href="founders.html" class="${page === 'founders.html' ? 'active' : ''}">For Founders</a>
      <a href="blog.html" class="${page === 'blog.html' ? 'active' : ''}">Blog</a>
      <a href="contact.html" class="${page === 'contact.html' ? 'active' : ''}">Contact Us &amp; FAQs</a>
    </div>
  `;

  const toggle = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  toggle?.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  const dropdown = document.getElementById('connect-dropdown');
  const trigger = dropdown?.querySelector('.nav-dropdown-trigger');
  trigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
  });
  document.addEventListener('click', () => {
    dropdown?.classList.remove('open');
    trigger?.setAttribute('aria-expanded', 'false');
  });
}

function renderFooter() {
  const host = document.getElementById('site-footer');
  if (!host) return;
  host.className = 'site-footer';
  host.innerHTML = `
    <div class="container">
      <div class="footer-top-banner">
        <div>
          <span class="eyebrow" style="background:rgba(255,255,255,0.14);color:#fff;">LoopFI Innovation Hub</span>
          <h3 style="margin-top:10px;">Unlock Your Next Chapter — Where Capital Meets Conviction.</h3>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="founders.html" class="btn btn-white">Pitch Your Startup</a>
          <a href="investors.html" class="btn btn-outline-light">Join Investor Syndicate</a>
        </div>
      </div>

      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" aria-label="LoopFI Home">${LOOPFI_LOGO_SVG('white')}</a>
          <p>Unite with visionary investors and ambitious founders on LoopFI to build, fund, and scale the next generation of category-defining companies.</p>
        </div>

        <div class="footer-col">
          <h4>Platform</h4>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="connect.html">Connect Hub</a></li>
            <li><a href="founders.html">For Founders</a></li>
            <li><a href="investors.html">For Investors</a></li>
            <li><a href="blog.html">Insights &amp; Blog</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Information</h4>
          <ul class="footer-links">
            <li><a href="contact.html#faqs">FAQs</a></li>
            <li><a href="legal.html#terms">Terms &amp; Conditions</a></li>
            <li><a href="legal.html#privacy">Privacy Policy</a></li>
            <li><a href="contact.html">Contact Us</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Need Help?</h4>
          <ul class="footer-links">
            <li>4220 Barnsley Gardens Way,<br>Cumming, GA 30040</li>
            <li><a href="mailto:contact@loopfi.vc">contact@loopfi.vc</a></li>
          </ul>
          <div style="display:flex;gap:10px;margin-top:16px;">
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style="width:36px;height:36px;border-radius:8px;background:rgba(255,255,255,0.1);display:inline-flex;align-items:center;justify-content:center;">in</a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X" style="width:36px;height:36px;border-radius:8px;background:rgba(255,255,255,0.1);display:inline-flex;align-items:center;justify-content:center;">𝕏</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>Copyright © 2026 LoopFI Innovation Hub. All Rights Reserved.</span>
        <span>Seed &amp; Pre-Series A Venture Syndicate • AI/ML • SaaS • BCI • HealthTech • ClimateTech • Robotics</span>
      </div>
    </div>
  `;
}

function initHeroDealToggle() {
  const buttons = document.querySelectorAll('[data-deal-mode]');
  if (!buttons.length) return;

  const modes = {
    seed: {
      investorInitials: 'AK',
      investorName: 'Amith K.',
      investorRole: 'Syndicate Angel • US / India',
      investorMetricLabel: 'Allocation Range',
      investorMetricValue: '$25,000 – $150,000',
      founderInitials: 'MT',
      founderName: 'Morgan T.',
      founderRole: 'Seed • AI-Native SaaS',
      founderMetricLabel: 'Target Round',
      founderMetricValue: '$250,000 @ $3.5M Cap',
    },
    prea: {
      investorInitials: 'SM',
      investorName: 'Family Office Partner',
      investorRole: 'Lead Co-Investor • Global',
      investorMetricLabel: 'Check Size',
      investorMetricValue: '$150,000 – $300,000',
      founderInitials: 'NR',
      founderName: 'NovaRobotics Inc.',
      founderRole: 'Pre-Series A • Robotics',
      founderMetricLabel: 'Syndicate Allocation',
      founderMetricValue: '$300,000 • IC Vetted',
    },
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const data = modes[btn.dataset.dealMode];
      if (!data) return;
      Object.entries(data).forEach(([key, val]) => {
        const el = document.querySelector(`[data-deal-field="${key}"]`);
        if (el) el.textContent = val;
      });
    });
  });
}

function initBlueprintTabs() {
  const tabs = document.querySelectorAll('.blueprint-tab');
  const panels = document.querySelectorAll('.blueprint-panel');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.blueprint;
      tabs.forEach((t) => t.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`blueprint-${target}`)?.classList.add('active');
    });
  });
}

function initFaqAccordion() {
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

function initForms() {
  document.querySelectorAll('form[data-loopfi-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const role = form.querySelector('[name="role"]')?.value || 'Inquiry';
      const name = form.querySelector('[name="name"]')?.value?.trim() || 'Partner';
      if (feedback) {
        feedback.textContent = `Thank you, ${name}. Your ${role} submission has been logged for our Investment Committee at contact@loopfi.vc.`;
        feedback.classList.add('visible');
      }
      form.reset();
    });
  });
}

function initBlogFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('[data-blog-category]');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      cards.forEach((card) => {
        card.style.display = cat === 'all' || card.dataset.blogCategory === cat ? '' : 'none';
      });
    });
  });
}

function initRevealAnimations() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  initHeroDealToggle();
  initBlueprintTabs();
  initFaqAccordion();
  initForms();
  initBlogFilters();
  initRevealAnimations();
});
