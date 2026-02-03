<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { slide, fade, fly } from 'svelte/transition';
  import { onMount } from 'svelte';

  // Theme State
  let isDarkMode = false;
  let mounted = false;

  onMount(() => {
    mounted = true;
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      isDarkMode = true;
      document.documentElement.setAttribute('data-bs-theme', 'dark');
    }
  });

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    const theme = isDarkMode ? 'dark' : 'light';
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
  }

  // BMAC Dropdown
  let isDropdownOpen = false;
  const bmacUsername = "axelbase";

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top py-3" style="z-index: 1050;">
  <nav class="container mx-auto glass-card rounded-pill px-4 py-2 shadow-lg border-0"
       style="max-width: 1280px; backdrop-filter: blur(16px);">
    <div class="d-flex align-items-center justify-content-between">
      <!-- Logo -->
      <a href="{base}/" class="d-flex align-items-center gap-3 text-decoration-none">
        <div class="logo-icon glass-card d-flex align-items-center justify-content-center" style="width: 48px; height: 48px; border-radius: 14px;">
          <i class="bi bi-safe2-fill fs-4" style="color: var(--color-accent);"></i>
        </div>
        <span class="fw-bold fs-5 d-none d-md-inline" style="color: var(--color-text-main); letter-spacing: -0.5px;">
          HD Explainer
        </span>
      </a>

      <!-- Desktop Nav -->
      <ul class="nav d-none d-lg-flex align-items-center gap-2 m-0">
        <li><a class="nav-link-custom" href="{base}/">Home</a></li>
        <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
        <li><a class="nav-link-custom" href="{base}/#how-to">How To Use</a></li>
        <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
        <li>
          <a class="nav-link-blog btn btn-sm rounded-pill px-4 fw-bold" href="{base}/blog"
             style="background: rgba(var(--color-accent-rgb), 0.12); color: var(--color-accent); border: 1px solid rgba(var(--color-accent-rgb), 0.3);">
            <i class="bi bi-journal-text me-2"></i>Blog
          </a>
        </li>
      </ul>

      <!-- Right Side Controls -->
      <div class="d-flex align-items-center gap-3">
        <!-- BMAC Button (restored original style) -->
        <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
          <button class="btn btn-coffee d-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-sm"
                  on:click={toggleDropdown} aria-label="Support project">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="coffee-steam">
              <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
            </svg>
            <span class="d-none d-sm-inline fw-bold">Buy me a coffee</span>
          </button>

          {#if isDropdownOpen}
            <div class="bmac-dropdown glass-card mt-3 shadow-xl rounded-4 overflow-hidden border-0 position-absolute end-0"
                 style="min-width: 260px; top: 100%; z-index: 1100;" transition:fly={{ y: -10, duration: 200 }}>

              <a href="https://buymeacoffee.com/{bmacUsername}" target="_blank" class="support-item d-flex justify-content-between align-items-center px-4 py-3" on:click={closeDropdown}>
                <span class="amount">$3</span>
                <span>One Coffee</span>
              </a>
              <a href="https://buymeacoffee.com/{bmacUsername}" target="_blank" class="support-item d-flex justify-content-between align-items-center px-4 py-3" on:click={closeDropdown}>
                <span class="amount">$5</span>
                <span>Two Coffees</span>
              </a>
              <a href="https://buymeacoffee.com/{bmacUsername}" target="_blank" class="support-item d-flex justify-content-between align-items-center px-4 py-3" on:click={closeDropdown}>
                <span class="amount">$10</span>
                <span>Three Coffees</span>
              </a>

              <div class="dropdown-divider my-2" style="border-color: var(--glass-border); opacity: 0.3;"></div>

              <a href="https://buymeacoffee.com/{bmacUsername}" target="_blank" class="support-item custom d-flex align-items-center px-4 py-3" on:click={closeDropdown}>
                <i class="bi bi-gift-fill me-2" style="color: var(--color-accent);"></i> Custom Amount
              </a>
              <a href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
                 class="support-item crypto d-flex align-items-center px-4 py-3" on:click={closeDropdown}>
                <i class="bi bi-currency-bitcoin me-2" style="color: #f59e0b;"></i> Crypto (Bitcoin)
              </a>
            </div>
          {/if}
        </div>

        <!-- Theme Toggle -->
        <button class="btn btn-theme-toggle rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                on:click={toggleTheme} aria-label="Toggle theme" style="width: 44px; height: 44px;">
          <i class="bi {isDarkMode ? 'bi-sun-fill' : 'bi-moon-stars-fill'} fs-5"></i>
        </button>

        <!-- Mobile Menu Toggle -->
        <button class="btn d-lg-none p-2 border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mobileNav" aria-expanded="false" aria-label="Toggle navigation">
          <i class="bi bi-grid-3x3-gap-fill fs-4" style="color: var(--color-accent);"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Collapse Menu -->
    <div class="collapse d-lg-none mt-3" id="mobileNav">
      <ul class="nav flex-column gap-2 text-center">
        <li><a class="nav-link-custom py-2 d-block" href="{base}/">Home</a></li>
        <li><a class="nav-link-custom py-2 d-block" href="{base}/#about">About</a></li>
        <li><a class="nav-link-custom py-2 d-block" href="{base}/#how-to">How To Use</a></li>
        <li><a class="nav-link-custom py-2 d-block" href="{base}/#faq">FAQ</a></li>
        <li>
          <a class="nav-link-blog d-block py-3 rounded-pill fw-bold mt-2" href="{base}/blog">
            <i class="bi bi-journal-text me-2"></i> Blog
          </a>
        </li>
      </ul>
    </div>
  </nav>
</header>

<main class="main-content pt-5">
  <slot />
</main>

<footer class="glass-card border-0 border-top mt-auto py-5">
  <div class="container text-center text-md-start small text-muted">
    <div class="row align-items-center">
      <div class="col-md-6 mb-3 mb-md-0" style="color: var(--color-text-muted); line-height: 1.6;">
        <span class="fw-bold brand-text">HD Wallet Explainer</span><br/>
        © {new Date().getFullYear()} • Secure, Private & Educational
      </div>
      <div class="col-md-6 text-center text-md-end">
        <div class="d-flex justify-content-center justify-content-md-end gap-4">
          <a href="{base}/privacy" class="footer-link">Privacy Policy</a>|
          <a href="{base}/terms" class="footer-link">Terms of Service</a>
        </div>
      </div>
    </div>
  </div>
</footer>

<style>
  :global(body) { transition: background-color 0.4s ease, color 0.4s ease; }

  .main-content { min-height: calc(100vh - 140px); padding-top: 100px; }

  .brand-text { color: var(--color-text-main); }

  .logo-icon {
    background: rgba(var(--color-accent-rgb), 0.12);
    backdrop-filter: blur(8px);
    transition: all 0.3s ease;
  }
  .nav-link-custom {
    color: var(--color-text-muted);
    font-weight: 600;
    padding: 0.6rem 1rem;
    border-radius: 12px;
    transition: all 0.25s ease;
  }
  .nav-link-custom:hover {
    color: var(--color-accent);
    background: rgba(var(--color-accent-rgb), 0.08);
  }

  .nav-link-blog {
    background: rgba(var(--color-accent-rgb), 0.15);
    color: var(--color-accent);
    border: 1px solid rgba(var(--color-accent-rgb), 0.3);
    transition: all 0.3s ease;
  }
  .nav-link-blog:hover {
    background: rgba(var(--color-accent-rgb), 0.25);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(var(--color-accent-rgb), 0.2);
  }

  .btn-theme-toggle {
    width: 44px;
    height: 44px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    backdrop-filter: blur(12px);
    transition: all 0.3s ease;
  }
  .btn-theme-toggle:hover {
    transform: scale(1.1) rotate(12deg);
    box-shadow: var(--glass-shadow);
  }

  /* Restored original BMAC button style */
  .btn-coffee {
    background: linear-gradient(135deg, #FFDD00, #ffea5e);
    color: #000;
    font-weight: 800;
    border: none;
    box-shadow: 0 4px 15px rgba(255, 221, 0, 0.35);
    transition: all 0.3s ease;
  }
  .btn-coffee:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(255, 221, 0, 0.45);
  }

  .coffee-steam {
    animation: steam 2s infinite ease-out;
  }
  @keyframes steam {
    0% { transform: translateY(0); opacity: 1; }
    100% { transform: translateY(-4px); opacity: 0; }
  }

  .bmac-dropdown {
    min-width: 260px;
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-shadow);
    position: absolute;
    top: 100%;
    left: 0;
    z-index: 1100;
  }

  .support-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 20px;
    color: var(--color-text-main);
    transition: all 0.2s ease;
  }
  .support-item:hover {
    background: rgba(var(--color-accent-rgb), 0.1);
    padding-left: 24px;
  }

  .support-item .amount {
    background: var(--color-accent);
    color: white;
    padding: 4px 10px;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 600;
  }

  .footer-link {
    color: var(--color-text-muted);
    text-decoration: none;
    transition: color 0.2s ease;
  }
  .footer-link:hover {
    color: var(--color-accent);
  }
</style>