<script>
  import { base } from '$app/paths';
  import { fade, fly, slide } from 'svelte/transition';
  import { onMount } from 'svelte';

  let mounted = false;
  let openFaq = null;

  onMount(() => {
    mounted = true;
  });

  const faqs = [
    {
      q: "What is a derivation path and why does it matter?",
      a: "A derivation path is a string like m/44'/0'/0'/0/0 that tells an HD wallet which specific address to generate from your seed phrase. It matters because using the wrong path can make funds invisible or incompatible between wallets. This tool shows exactly what each segment means so you can verify paths yourself."
    },
    {
      q: "Does this tool generate real wallet keys or addresses?",
      a: "No. It never performs any cryptographic operations, never asks for seed phrases, and never generates private or public keys. It only parses, validates, and visualizes the structure of the path string you enter."
    },
    {
      q: "Why does the visualizer reject some paths?",
      a: "It enforces BIP-44 best practices: purpose, coin type, and account should be hardened (with '), while change and address index should not. This matches how most wallets work and prevents common security or compatibility mistakes."
    },
    {
      q: "Can I use this tool offline?",
      a: "Yes. After the first load, everything runs in your browser. You can save the page locally or use it without internet (except for loading Bootstrap icons if not cached)."
    },
    {
      q: "Which cryptocurrencies are supported?",
      a: "Any that follow BIP-44 or similar standards. The visualizer recognizes common SLIP-44 coin types (Bitcoin = 0, Ethereum = 60, etc.) and shows them in descriptions. Custom or unknown coin types are still visualized correctly."
    },
    {
      q: "Is my entered path stored or sent anywhere?",
      a: "No. All processing is client-side. Nothing is logged, tracked, or transmitted. Your privacy is fully protected."
    },
    {
      q: "Why are some levels colored differently?",
      a: "Hardened levels (ending in ') use a distinct background and border to make security boundaries obvious. This helps you quickly see which parts of the path are cryptographically isolated."
    }
  ];
</script>

<svelte:head>
  <title>HD Wallet Derivation Path Explainer – Visualize BIP-44 Paths</title>
  <meta name="description" content="Free, client-side tool to understand and visualize HD wallet derivation paths (BIP-44). See the hierarchy from master to address index, learn hardening rules, and compare common standards like legacy, SegWit, and Taproot." />
  <meta name="keywords" content="HD wallet, derivation path, BIP-44, BIP-32, wallet path visualizer, hardened derivation, coin type SLIP-44, address index, client-side crypto tool" />

  <meta property="og:title" content="HD Wallet Derivation Path Explainer – Visualize BIP-44 Paths" />
  <meta property="og:description" content="Interactive client-side visualizer for understanding hierarchical deterministic wallet paths. Educational tool – no keys generated, no data collected." />
  <meta property="og:url" content="{base}/" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="HD Wallet Derivation Path Explainer – Visualize BIP-44 Paths" />
  <meta name="twitter:description" content="Interactive client-side visualizer for understanding hierarchical deterministic wallet paths. Educational tool – no keys generated, no data collected." />
  <meta name="twitter:image" content="{base}/AxelLab-Logo1.jpg" />
</svelte:head>

<div class="container min-vh-100 d-flex flex-column align-items-center justify-content-center py-5">
  {#if mounted}
    <div class="text-center mb-5">
      <div in:fly={{ y: -30, duration: 1000 }}>
        <span class="badge rounded-pill px-4 py-2 mb-4 fw-bold border border-opacity-25"
              style="background: var(--glass-bg); border-color: var(--color-accent); color: var(--color-accent);">
          <i class="bi bi-shield-lock-fill me-2"></i> CRYPTOGRAPHIC EDUCATION
        </span>
        <h1 class="display-3 fw-bold mb-4" style="color: var(--color-text-main);">
          Master the <span class="text-gradient">Seed Flow</span>
        </h1>
      </div>

      <div in:fade={{ duration: 1000, delay: 400 }}>
        <p class="mt-5" style="color: var(--color-text-muted); max-width: 720px; margin: 0 auto; padding-bottom: 50px;">
          One seed phrase, billions of addresses. Explore the hierarchical deterministic logic behind modern crypto wallets with our visual architect.
        </p>
      </div>

<div class="row g-4 justify-content-center" in:fly={{ y: 60, duration: 1200, delay: 700 }}>
  <!-- Visualizer Card -->
  <div class="col-md-5 col-lg-4">
    <a href="{base}/visualizer" 
       class="feature-card glass-card text-decoration-none h-100 d-flex flex-column overflow-hidden position-relative"
       style="border-radius: var(--radius-lg); transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);">
      <div class="card-glow position-absolute top-0 start-0 w-100 h-100 opacity-0 transition-opacity duration-500" 
           style="background: radial-gradient(circle at 30% 20%, rgba(var(--color-accent-rgb), 0.18), transparent 70%); pointer-events: none;"></div>
      
      <div class="p-5 d-flex flex-column h-100 position-relative z-1">
        <div class="icon-circle mx-auto mb-4 d-flex align-items-center justify-content-center transition-transform duration-400"
             style="width: 80px; height: 80px; border-radius: 20px; background: rgba(var(--color-accent-rgb), 0.15); backdrop-filter: blur(8px); border: 1px solid rgba(var(--color-accent-rgb), 0.25);">
          <i class="bi bi-diagram-3-fill" style="font-size: 2.8rem; color: var(--color-accent);"></i>
        </div>

        <h3 class="h4 fw-bold mb-3 text-center" style="color: var(--color-text-main);">
          Path Visualizer
        </h3>

        <p class="small flex-grow-1 mb-4 text-center" style="color: var(--color-text-muted); line-height: 1.6;">
          Enter any derivation path (e.g. m/44'/60'/0'/0/0) and see the full hierarchical tree render instantly — hardened levels highlighted, coin types recognized.
        </p>

        <div class="action-label d-flex align-items-center justify-content-center gap-2 mt-auto fw-semibold"
             style="color: var(--color-accent); font-size: 0.95rem; letter-spacing: 0.5px; transition: all 0.3s ease;">
          Explore Visualizer
          <i class="bi bi-arrow-right-short fs-5 transition-transform duration-300"></i>
        </div>
      </div>
    </a>
  </div>

  <!-- Explainer Card -->
  <div class="col-md-5 col-lg-4">
    <a href="{base}/explainer" 
       class="feature-card glass-card text-decoration-none h-100 d-flex flex-column overflow-hidden position-relative"
       style="border-radius: var(--radius-lg); transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);">
      <div class="card-glow position-absolute top-0 start-0 w-100 h-100 opacity-0 transition-opacity duration-500" 
           style="background: radial-gradient(circle at 70% 80%, rgba(var(--color-accent-rgb), 0.18), transparent 70%); pointer-events: none;"></div>
      
      <div class="p-5 d-flex flex-column h-100 position-relative z-1">
        <div class="icon-circle mx-auto mb-4 d-flex align-items-center justify-content-center transition-transform duration-400"
             style="width: 80px; height: 80px; border-radius: 20px; background: rgba(var(--color-accent-rgb), 0.15); backdrop-filter: blur(8px); border: 1px solid rgba(var(--color-accent-rgb), 0.25);">
          <i class="bi bi-mortarboard-fill" style="font-size: 2.8rem; color: var(--color-accent);"></i>
        </div>

        <h3 class="h4 fw-bold mb-3 text-center" style="color: var(--color-text-main);">
          Logic Guide
        </h3>

        <p class="small flex-grow-1 mb-4 text-center" style="color: var(--color-text-muted); line-height: 1.6;">
          Deep dive into every level of BIP-44: master node, purpose, coin type, account, change, and address index — with clear explanations and common examples.
        </p>

        <div class="action-label d-flex align-items-center justify-content-center gap-2 mt-auto fw-semibold"
             style="color: var(--color-accent); font-size: 0.95rem; letter-spacing: 0.5px; transition: all 0.3s ease;">
          Read the Guide
          <i class="bi bi-arrow-right-short fs-5 transition-transform duration-300"></i>
        </div>
      </div>
    </a>
  </div>
</div>
<style>
  .feature-card {
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-shadow);
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    overflow: hidden;
  }

  .feature-card:hover {
    transform: translateY(-14px) scale(1.02);
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);
    border-color: rgba(var(--color-accent-rgb), 0.4);
  }

  .feature-card:hover .icon-circle {
    transform: scale(1.12) rotate(5deg);
    box-shadow: 0 12px 30px rgba(var(--color-accent-rgb), 0.25);
  }

  .feature-card:hover .action-label {
    color: var(--color-accent-hover);
  }

  .feature-card:hover .action-label i {
    transform: translateX(6px);
  }

  .feature-card:hover .card-glow {
    opacity: 1;
  }

  .icon-circle {
    transition: all 0.4s ease;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  }

  .action-label i {
    transition: transform 0.3s ease;
  }
</style>
    </div>
  {/if}
</div>

<!-- About Section -->
<section id="about" class="py-5 border-top border-bottom" style="border-color: var(--glass-border); background: var(--primary-bg);">
  <div class="container py-5">
    <div class="row align-items-center">
      <div class="col-lg-6 mb-5 mb-lg-0">
        <h2 class="display-5 fw-bold mb-4" style="color: var(--color-text-main);">Why We Built This</h2>
        <p class="lead mb-4" style="color: var(--color-text-muted);">
          Most cryptocurrency users treat derivation paths as mysterious “magic strings” that somehow produce wallet addresses. Yet these paths are the backbone of modern self-custody. Understanding them builds real confidence when managing funds across Bitcoin, Ethereum, or any BIP-44 compatible chain.
        </p>
        <p class="mb-4" style="color: var(--color-text-main);">
          This tool exists to demystify <strong>hierarchical deterministic (HD) wallets</strong>. A single 12- or 24-word seed phrase can generate an unlimited number of private-public key pairs. The derivation path tells the wallet exactly which branch of that tree to follow — purpose, coin type, account, change, or address index. Without knowing what each segment means, users risk misconfiguring wallets, using incompatible software, or misunderstanding recovery instructions.
        </p>
        <p class="mb-4" style="color: var(--color-text-main);">
          We created a clean, interactive visualizer that turns a path like <code>m/44'/60'/0'/0/5</code> into an intuitive tree diagram. You instantly see how the master node branches downward, which levels are hardened for security, which coin type is recognized, and what each part actually controls. The goal is simple: replace confusion with clarity so you can verify paths, compare wallet standards (legacy vs native SegWit vs Taproot), and read documentation with confidence.
        </p>
        <p class="mb-4" style="color: var(--color-text-main);">
          Everything runs 100% in your browser. No data leaves your device — not the path you type, not any generated visualization. This ensures maximum privacy while you explore concepts that are normally hidden behind wallet software.
        </p>
        <p style="color: var(--color-text-main);">
          Whether you're new to self-custody or an experienced user double-checking recovery paths, this explainer helps you own your understanding of how your assets are organized on the blockchain.
        </p>
      </div>
      <div class="col-lg-6">
        <div class="glass-card p-5 text-center">
          <i class="bi bi-hdd-network" style="font-size: 5rem; color: var(--color-accent);"></i>
          <h4 class="mt-4 fw-bold" style="color: var(--color-text-main);">100% Client Side</h4>
          <p class="small mb-0" style="color: var(--color-text-muted);">
            No server, no tracking, no data collection. Every path is parsed, validated, and visualized locally using standard BIP-32/BIP-44 logic — nothing more.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- How to Use Section -->
<section id="how-to" class="py-5">
  <div class="container py-5 text-center">
    <h2 class="display-5 fw-bold mb-5" style="color: var(--color-text-main);">How to Use the Explainer</h2>
    <p class="lead mb-5" style="color: var(--color-text-muted); max-width: 720px; margin: 0 auto;">
      The tool has three simple pages that together help you master derivation paths. No registration, no installation — just open and explore.
    </p>

    <div class="row g-4 justify-content-center">
      <div class="col-md-4">
        <div class="glass-card p-4 h-100 d-flex flex-column">
          <div class="step-num mb-4 mx-auto" style="background: var(--color-accent); color: white;">1</div>
          <h5 class="fw-bold mb-3" style="color: var(--color-text-main);">Start on the Home Page</h5>
          <p class="small flex-grow-1 mb-4" style="color: var(--color-text-muted);">
            The landing page gives you a quick overview of HD wallets and shows four common real-world paths: Bitcoin legacy, Ethereum, nested SegWit, and native SegWit. Each path is already broken down into its levels with short explanations. Click the navigation links to dive deeper.
          </p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="glass-card p-4 h-100 d-flex flex-column">
          <div class="step-num mb-4 mx-auto" style="background: var(--color-accent); color: white;">2</div>
          <h5 class="fw-bold mb-3" style="color: var(--color-text-main);">Read the Explainer Page</h5>
          <p class="small flex-grow-1 mb-4" style="color: var(--color-text-muted);">
            This page lists every segment of a standard BIP-44 path — master, purpose, coin type, account, change, address index. Each has a clear description, why it exists, whether it should be hardened, and common examples (e.g., 0' = Bitcoin, 60' = Ethereum). Use this as your reference when reading wallet documentation or export files.
          </p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="glass-card p-4 h-100 d-flex flex-column">
          <div class="step-num mb-4 mx-auto" style="background: var(--color-accent); color: white;">3</div>
          <h5 class="fw-bold mb-3" style="color: var(--color-text-main);">Experiment in the Visualizer</h5>
          <p class="small flex-grow-1 mb-4" style="color: var(--color-text-muted);">
            Type or paste any path into the input field and click Visualize. The tool instantly draws a vertical tree diagram showing the full hierarchy. Hardened levels are visually distinct, recognized coin types show extra context, and hovering over a node reveals its detailed purpose. Try valid paths, invalid ones (to see friendly error messages), or very deep paths — everything updates live in your browser.
          </p>
        </div>
      </div>
    </div>

    <p class="mt-5" style="color: var(--color-text-muted); max-width: 720px; margin: 0 auto;">
      The entire experience is stateless and private. Nothing is saved, tracked, or sent anywhere. Use it to verify paths before importing wallets, compare different standards, or simply learn how one seed controls your entire crypto portfolio.
    </p>
  </div>
</section>

<!-- FAQ Section -->
<section id="faq" class="py-5 mb-5">
  <div class="container">
    <div class="glass-card p-5 mx-auto" style="max-width: 900px;">
      <h2 class="display-6 fw-bold text-center mb-5" style="color: var(--color-text-main);">Frequently Asked Questions</h2>
      <div class="accordion-custom">
        {#each faqs as faq, i}
          <div class="border-bottom mb-4 pb-4" style="border-color: var(--glass-border);">
            <button
              class="w-100 text-start border-0 bg-transparent d-flex justify-content-between align-items-center py-3 px-0"
              on:click={() => openFaq = openFaq === i ? null : i}
            >
              <span class="fw-bold" style="color: var(--color-text-main); font-size: 1.15rem;">{faq.q}</span>
              <i class="bi {openFaq === i ? 'bi-dash-circle-fill' : 'bi-plus-circle-fill'}" style="color: var(--color-accent); font-size: 1.4rem;"></i>
            </button>
            {#if openFaq === i}
              <div class="mt-3 small px-0" transition:slide style="color: var(--color-text-muted);">
                {faq.a}
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>

  .feature-card {
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-shadow);
    border-radius: var(--radius-lg);
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    overflow: hidden;
    position: relative;
  }

  .feature-card:hover {
    transform: translateY(-12px);
    border-color: var(--color-accent);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
  }

  .icon-circle {
    width: 70px;
    height: 70px;
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  }

  .action-label {
    font-weight: 700;
    color: var(--color-accent);
    font-size: 0.95rem;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .step-num {
    width: 50px;
    height: 50px;
    background: var(--color-accent);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 1.4rem;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  }

  #about, #how-to, #faq {
    scroll-margin-top: 100px;
  }

  .accordion-custom button {
    outline: none;
    transition: background 0.2s ease;
  }

  .accordion-custom button:hover {
    background: rgba(var(--color-accent), 0.05);
  }

  .badge {
    background: rgba(var(--color-accent), 0.1);
    color: var(--color-accent);
    border: 1px solid rgba(var(--color-accent), 0.2);
  }
</style>