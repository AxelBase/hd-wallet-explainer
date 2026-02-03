<script lang="ts">
  import { base } from '$app/paths';
  import { getExplanations } from '$lib/derivationLogic';
  import { fly, fade, slide } from 'svelte/transition';
  import { onMount } from 'svelte';
  
  const explanations = getExplanations();
  let mounted = false;

  onMount(() => {
    mounted = true;
  });
</script>

<div class="explainer-page">
  <div class="container py-5">
    
    {#if mounted}
      <div class="text-center mb-5" in:fly={{ y: -20, duration: 1000 }}>
        <span class="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-3 fw-bold border border-primary border-opacity-25">
          <i class="bi bi-book-half me-2"></i> TECHNICAL DOCUMENTATION
        </span>
        <h1 class="display-4 fw-bold brand-text tracking-tight">Logic <span class="text-accent-gradient">Architecture</span></h1>
        <p class="subtitle mx-auto" style="max-width: 600px;">A deep dive into the BIP-44 hierarchical deterministic (HD) derivation layers.</p>
        <div class="header-line mx-auto"></div>
      </div>
    {/if}

    <div class="row g-4">
      {#each explanations as exp, i}
        <div class="col-12 col-lg-6">
          {#if mounted}
            <div 
              class="glass-card h-100 shadow-sm" 
              in:fly={{ x: i % 2 === 0 ? -30 : 30, duration: 800, delay: i * 150 }}
            >
              <div class="card-top-accent"></div>
              
              <div class="d-flex flex-column flex-sm-row align-items-start gap-4 p-4">
                <div class="component-visual mx-auto mx-sm-0">
                  <svg width="85" height="85" viewBox="0 0 80 80">
                    <defs>
                      <linearGradient id="grad-{i}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:var(--color-accent); stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#8b5cf6; stop-opacity:1" />
                      </linearGradient>
                      <filter id="glow-{i}">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    <rect width="80" height="80" rx="22" fill="url(#grad-{i})" class="svg-rect-anim" />
                    <text x="50%" y="55%" text-anchor="middle" fill="white" font-weight="900" font-size="10" style="letter-spacing: 0.5px;">
                      {exp.level.toUpperCase()}
                    </text>
                  </svg>
                </div>

                <div class="flex-grow-1">
                  <h3 class="h5 fw-bold brand-text mb-2 d-flex align-items-center">
                    {exp.level}
                    {#if exp.level.includes("'") || i < 3}
                      <i class="bi bi-shield-lock-fill ms-2 text-primary opacity-50 fs-6"></i>
                    {/if}
                  </h3>
                  <p class="desc-text mb-4 opacity-75">{exp.desc}</p>
                  
                  <div class="info-pill-container d-flex flex-wrap gap-2">
                    <div class="info-pill">
                      <span class="label">Example</span>
                      <code class="value">
                        {exp.level === 'purpose' ? "44'" : exp.level === 'coin_type' ? "60' (ETH)" : '0'}
                      </code>
                    </div>
                    
                    <div class="info-pill {exp.level.includes("'") || i < 3 ? 'hardened' : ''}">
                      <span class="label">Security</span>
                      <span class="value">
                        {exp.level.includes("'") || i < 3 ? "Hardened" : "Standard"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          {/if}
        </div>
      {/each}
    </div>

<div class="mt-5 d-flex flex-column flex-sm-row justify-content-center align-items-center gap-4">
  <!-- Back to Home -->
  <a
    href="{base}/"
    class="btn glass-nav-btn d-inline-flex align-items-center justify-content-center px-5 py-3 gap-2"
  >
    <i class="bi bi-arrow-left fs-5"></i>
    <span>Back to Home</span>
  </a>

  <!-- Open Visualizer (primary call-to-action) -->
  <a
    href="{base}/visualizer"
    class="btn glass-nav-btn glass-nav-primary d-inline-flex align-items-center justify-content-center px-5 py-3 gap-2 shadow-lg"
  >
    <span class="fw-semibold">Open Visualizer</span>
    <i class="bi bi-diagram-3-fill fs-5"></i>
  </a>
</div>

<style>
  .glass-nav-btn {
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--glass-border);
    border-radius: 9999px;
    color: var(--color-text-main);
    font-size: 1.05rem;
    font-weight: 500;
    transition: all 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);
    box-shadow: var(--glass-shadow);
    min-width: 220px;
    overflow: hidden;
    position: relative;
  }

  .glass-nav-btn:hover,
  .glass-nav-btn:focus-visible {
    transform: translateY(-4px);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.14);
    background: linear-gradient(135deg, var(--glass-bg), rgba(var(--color-accent), 0.08));
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  .glass-nav-btn:active {
    transform: translateY(-1px);
    box-shadow: var(--glass-shadow);
  }

  /* Primary CTA variant */
  .glass-nav-primary {
    background: linear-gradient(135deg, var(--color-accent), var(--color-accent-hover));
    border: none;
    color: white;
    font-weight: 600;
    box-shadow: 0 8px 32px rgba(var(--color-accent), 0.35);
  }

  .glass-nav-primary:hover,
  .glass-nav-primary:focus-visible {
    transform: translateY(-5px) scale(1.03);
    box-shadow: 0 20px 60px rgba(var(--color-accent), 0.45);
    background: linear-gradient(135deg, var(--color-accent-hover), var(--color-accent));
  }

  .glass-nav-primary:active {
    transform: translateY(-1px) scale(0.98);
  }

  /* Responsive stacking & sizing */
  @media (max-width: 576px) {
    .glass-nav-btn {
      width: 100%;
      min-width: unset;
      margin-bottom: 1rem;
    }
  }

  /* Icon adjustment */
  .glass-nav-btn i {
    transition: transform 0.28s ease;
  }

  .glass-nav-btn:hover i {
    transform: translateX(3px);
  }

  .glass-nav-primary i {
    transform: translateX(0);
  }

  .glass-nav-primary:hover i {
    transform: translateX(5px);
  }
</style>  </div>
</div>

<style>
  .explainer-page {
    min-height: 100vh;
    padding-top: 100px;
    background: radial-gradient(circle at 10% 20%, rgba(var(--color-accent-rgb), 0.03) 0%, transparent 40%);
  }

  .brand-text { color: var(--color-text-main); }

  .text-accent-gradient {
    background: linear-gradient(135deg, var(--color-accent), #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .subtitle {
    color: var(--color-text-muted);
    font-weight: 500;
  }

  .header-line {
    width: 50px;
    height: 4px;
    background: var(--color-accent);
    border-radius: 10px;
    margin-top: 20px;
    opacity: 0.6;
  }

  /* GLASS CARD STYLING */
  .glass-card {
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: 28px;
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  }

  .glass-card:hover {
    transform: translateY(-5px);
    border-color: var(--color-accent);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08) !important;
  }

  .card-top-accent {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 3px;
    background: linear-gradient(90deg, var(--color-accent), #8b5cf6);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .glass-card:hover .card-top-accent { opacity: 1; }

  /* SVG ANIMATION */
  .svg-rect-anim {
    transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    transform-origin: center;
  }

  .glass-card:hover .svg-rect-anim {
    transform: rotate(8deg) scale(1.05);
    filter: brightness(1.1);
  }

  .desc-text {
    color: var(--color-text-main);
    line-height: 1.6;
    font-size: 0.95rem;
  }

  /* INFO PILLS */
  .info-pill {
    background: var(--input-bg);
    border: 1px solid var(--glass-border);
    padding: 6px 14px;
    border-radius: 50px;
    font-size: 0.75rem;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .info-pill.hardened {
    border-color: rgba(var(--color-accent-rgb), 0.3);
    background: rgba(var(--color-accent-rgb), 0.05);
  }

  .info-pill .label {
    font-weight: 800;
    color: var(--color-text-muted);
    text-transform: uppercase;
    font-size: 0.65rem;
  }

  .info-pill .value {
    color: var(--color-accent);
    font-weight: 700;
  }

  .info-pill.hardened .value {
    color: var(--color-accent);
  }

</style>