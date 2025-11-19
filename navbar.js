class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          position: sticky;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          backdrop-filter: blur(12px);
          background: rgba(2, 6, 23, 0.8);
          border-bottom: 1px solid #1f2937;
        }
        .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 1.25rem;
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          height: 64px;
          align-items: center;
        }
        .logo {
          font-size: 1.1rem;
          font-family: 'Space Grotesk', system-ui, sans-serif;
          font-weight: 700;
          color: #38BDF8;
          text-decoration: none;
          letter-spacing: -0.01em;
        }
        .nav-links {
          display: none;
          gap: 1.25rem;
          align-items: center;
        }
        .nav-link {
          color: #9CA3AF;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.25s ease;
        }
        .nav-link:hover { color: #38BDF8; }
        .mobile-btn { display: inline-flex; color: #F9FAFB; background: none; border: 0; }
        @media (min-width: 860px) {
          .nav-links { display: flex; }
          .mobile-btn { display: none; }
        }
      </style>
      <nav>
        <div class="container">
          <div class="nav-content">
            <a href="#hero" class="logo">Virus</a>
            <div class="nav-links" part="links">
              <a href="#about" class="nav-link">About</a>
              <a href="#skills" class="nav-link">Skills</a>
              <a href="#work" class="nav-link">Work</a>
              <a href="#services" class="nav-link">Services</a>
              <a href="#gallery" class="nav-link">Gallery</a>
              <a href="#proof" class="nav-link">Proof</a>
              <a href="#contact" class="nav-link">Contact</a>
            </div>
            <button class="mobile-btn" aria-label="Toggle menu" aria-expanded="false">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 6h16M4 12h16M4 18h16" stroke="#F9FAFB" stroke-width="2" stroke-linecap="round"/></svg>
            </button>
          </div>
        </div>
      </nav>
    `;

    const btn = this.shadowRoot.querySelector('.mobile-btn');
    const links = this.shadowRoot.querySelector('[part="links"]');
    const mq = window.matchMedia('(max-width: 859px)');

    const apply = () => {
      if (mq.matches) {
        links.style.display = links.style.display === 'flex' ? 'none' : 'none';
        links.style.flexDirection = 'column';
        links.style.gap = '0.75rem';
        links.style.position = 'absolute';
        links.style.top = '64px';
        links.style.right = '1.25rem';
        links.style.background = 'rgba(2,6,23,0.95)';
        links.style.border = '1px solid #1f2937';
        links.style.padding = '0.75rem 1rem';
        links.style.borderRadius = '0.75rem';
      }
    };
    apply();

    btn?.addEventListener('click', () => {
      const visible = links.style.display === 'flex';
      links.style.display = visible ? 'none' : 'flex';
      btn.setAttribute('aria-expanded', String(!visible));
    });
  }
}
customElements.define('custom-navbar', CustomNavbar);