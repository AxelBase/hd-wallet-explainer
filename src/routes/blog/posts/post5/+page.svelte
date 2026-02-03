<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Common Derivation Paths Compared – Legacy, SegWit, Native | HD Wallet Path Explainer</title>
  <meta name="description" content="Compare the most widely used derivation paths: m/44' for legacy, m/49' for nested SegWit, m/84' for native SegWit, and m/86' for Taproot. See what each means for your wallet." />
  <meta property="og:title" content="Common Derivation Paths Compared – Legacy, SegWit, Native | HD Wallet Path Explainer" />
  <meta property="og:description" content="Compare the most widely used derivation paths: m/44' for legacy, m/49' for nested SegWit, m/84' for native SegWit, and m/86' for Taproot. See what each means for your wallet." />
  <meta property="og:url" content="{base}/blog/posts/post5" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout" style="padding-top: 50px;">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Common Derivation Paths Compared – Legacy, SegWit, Native</p>
  </div>

  <article class="prose">
    <h1>Common Derivation Paths Compared – Legacy, SegWit, Native</h1>

    <p class="post-meta">Published: February 18, 2026</p>

    <p>Modern wallets support several derivation path standards beyond the original BIP-44. Each uses a different purpose value in the second position to signal the address format and script type. Understanding these differences helps when switching wallets, recovering funds, or verifying compatibility between software.</p>

    <h2>Legacy – m/44'/…</h2>

    <p>This is the original BIP-44 path with purpose 44 hardened. It generates Pay-to-Public-Key-Hash addresses starting with 1 on Bitcoin. These addresses are widely accepted but have higher transaction fees and less privacy compared to newer formats. Most older wallets default to this path.</p>

    <h2>Nested SegWit – m/49'/…</h2>

    <p>Purpose 49 hardened creates Pay-to-Script-Hash wrapped SegWit addresses starting with 3. These are backward compatible with older systems while still benefiting from SegWit discounts on fees. Many wallets adopted this as a transition format before native SegWit became standard.</p>

    <h2>Native SegWit – m/84'/…</h2>

    <p>Purpose 84 hardened produces Bech32 addresses starting with bc1. These are pure SegWit addresses offering the lowest fees and best privacy features. Most modern wallets now recommend or default to this path for Bitcoin transactions.</p>

    <h2>Taproot – m/86'/…</h2>

    <p>Purpose 86 hardened is used for Taproot addresses, also starting with bc1 but using a different script version. Taproot improves privacy, efficiency for complex scripts, and enables new features like Schnorr signatures. It is the newest standard and increasingly supported.</p>

    <h3>Quick Comparison Table (text version)</h3>
    <ul>
      <li>m/44' → Legacy (P2PKH, starts with 1)</li>
      <li>m/49' → Nested SegWit (P2SH-P2WPKH, starts with 3)</li>
      <li>m/84' → Native SegWit (P2WPKH, starts with bc1q)</li>
      <li>m/86' → Taproot (P2TR, starts with bc1p)</li>
    </ul>

    <p>The visualizer recognizes these common purpose values and displays them clearly. You can experiment with each path to see how the tree structure remains consistent while the purpose changes the interpretation.</p>

    <h2>FAQ</h2>

    <details>
      <summary>Can I mix paths in one wallet?</summary>
      <p>Some wallets support multiple paths for the same coin, but most use only one to avoid confusion and ensure full balance visibility.</p>
    </details>

    <details>
      <summary>Which path should I use today?</summary>
      <p>For Bitcoin, native SegWit (84') or Taproot (86') are recommended for new wallets due to lower fees and better features.</p>
    </details>

    <details>
      <summary>Does Ethereum use these same purpose values?</summary>
      <p>Ethereum typically uses purpose 44' like legacy Bitcoin, but follows its own address format rules after that.</p>
    </details>

    <p class="italic-note">The next post explains why the tool strictly validates hardening rules on certain levels.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
    color: var(--color-text-main);
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
    color: var(--color-text-muted);
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    padding: 0.75rem 1.25rem;
    box-shadow: var(--glass-shadow);
  }

  .breadcrumbs a {
    color: var(--color-accent);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .breadcrumbs a:hover {
    color: var(--color-accent-hover);
    text-decoration: underline;
  }

  .breadcrumbs span,
  .breadcrumbs p {
    margin: 0;
    color: var(--color-text-muted);
  }

  .prose {
    line-height: 1.85;
  }

  .prose .post-meta {
    color: var(--color-text-muted);
    font-size: 0.95rem;
    margin-bottom: 2.25rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 1.25rem;
  }

  .prose h1,
  .prose h2,
  .prose h3 {
    color: var(--color-text-main);
  }

  .prose h1 {
    font-size: 2.6rem;
    margin-bottom: 0.75rem;
    font-weight: 700;
  }

  .prose h2 {
    margin-top: 3rem;
    margin-bottom: 1rem;
    font-size: 1.95rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 0.75rem;
  }

  .prose h3 {
    font-size: 1.55rem;
    margin-top: 2.25rem;
    margin-bottom: 0.75rem;
  }

  .prose p {
    color: var(--color-text-main);
    margin-bottom: 1.4rem;
  }

  .prose ul {
    list-style-type: none;
    padding-left: 1.5rem;
    margin-bottom: 1.5rem;
  }

  .prose ul li {
    position: relative;
    padding-left: 1.75rem;
    margin-bottom: 0.75rem;
    color: var(--color-text-main);
  }

  .prose ul li::before {
    content: '→';
    position: absolute;
    left: 0;
    color: var(--color-accent);
    font-weight: bold;
  }

  .prose details {
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    padding: 1.25rem;
    margin-bottom: 1.25rem;
    box-shadow: var(--glass-shadow);
    transition: all 0.25s ease;
  }

  .prose details[open] {
    background: rgba(var(--glass-bg), 0.9);
  }

  .prose summary {
    cursor: pointer;
    font-weight: 600;
    color: var(--color-accent);
    list-style: none;
    outline: none;
  }

  .prose summary::-webkit-details-marker {
    display: none;
  }

  .prose summary::before {
    content: '+';
    margin-right: 0.9rem;
    color: var(--color-accent);
    font-weight: bold;
    display: inline-block;
    transition: transform 0.25s ease;
  }

  .prose details[open] summary::before {
    transform: rotate(45deg);
  }

  .prose details p {
    margin-top: 1.25rem;
    padding-left: 1.75rem;
    border-left: 3px solid var(--color-accent);
    color: var(--color-text-muted);
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--color-text-muted);
    text-align: center;
    margin-top: 3.5rem;
    padding: 1.25rem;
    background: var(--glass-bg);
    border-radius: 12px;
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-shadow);
  }
</style>