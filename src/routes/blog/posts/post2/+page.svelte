<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Understanding the m/ Purpose / Coin Type Structure | HD Wallet Path Explainer</title>
  <meta name="description" content="Explore the first three levels of a BIP-44 derivation path: master, purpose, and coin type. Learn why they are hardened and what values are commonly used." />
  <meta property="og:title" content="Understanding the m/ Purpose / Coin Type Structure | HD Wallet Path Explainer" />
  <meta property="og:description" content="Explore the first three levels of a BIP-44 derivation path: master, purpose, and coin type. Learn why they are hardened and what values are commonly used." />
  <meta property="og:url" content="{base}/blog/posts/post2" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout" style="padding-top: 50px;">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Understanding the m/ Purpose / Coin Type Structure</p>
  </div>

  <article class="prose">
    <h1>Understanding the m/ Purpose / Coin Type Structure</h1>

    <p class="post-meta">Published: February 12, 2026</p>

    <p>Every derivation path begins with m, the master node. This is the root of the entire key tree, created directly from your seed phrase. From there, the path follows a standard pattern defined in BIP-44: m/purpose'/coin_type'/account'/change/address_index. The first three levels after m have special meaning and almost always use hardened derivation.</p>

    <h2>The Purpose Level</h2>

    <p>The first number after m is the purpose field, almost always set to 44 followed by an apostrophe to indicate hardening. This number signals that the wallet follows the BIP-44 standard for multi-account, multi-coin hierarchies. Using 44 tells any compatible software exactly how to interpret the rest of the path. Some wallets use other purpose values like 49 for nested SegWit or 84 for native SegWit, but 44 remains the most common baseline.</p>

    <h2>The Coin Type Level</h2>

    <p>The second level is coin type, also hardened. This value comes from the SLIP-44 registry and identifies which cryptocurrency the path belongs to. Bitcoin uses 0, Ethereum uses 60, Binance Coin uses 714, and many others have their own assigned numbers. Hardening this level ensures that keys for different coins remain cryptographically separated even if the same seed is used. This protects against cross-chain attacks and keeps funds isolated by design.</p>

    <h3>Why Hardening Matters Here</h3>
    <p>Hardened derivation uses a different cryptographic method that prevents child keys from being derived if someone knows a public key higher in the tree. For the first three levels this adds an important layer of security, especially when the same seed manages multiple blockchains.</p>

    <p>The tool highlights these levels clearly in the visualizer. You can immediately see which segment is hardened and what coin type is recognized, helping you confirm that a path matches the wallet you expect.</p>

    <h2>FAQ</h2>

    <details>
      <summary>What happens if coin type is not hardened?</summary>
      <p>Most wallets reject or warn about non-hardened coin types because it reduces security. The explainer enforces this standard to teach correct usage.</p>
    </details>

    <details>
      <summary>Can I use the same purpose for different coins?</summary>
      <p>No. Purpose is usually fixed per standard, while coin type changes to separate assets. Using the wrong purpose can cause compatibility issues.</p>
    </details>

    <details>
      <summary>Where can I find coin type numbers?</summary>
      <p>They are listed in the official SLIP-44 registry maintained by the cryptocurrency community.</p>
    </details>

    <p class="italic-note">The next article explains how the change level separates receive and change addresses in everyday wallet use.</p>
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