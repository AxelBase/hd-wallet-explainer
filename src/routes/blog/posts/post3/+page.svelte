<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Change vs Receive Addresses – The Role of Level 4 | HD Wallet Path Explainer</title>
  <meta name="description" content="Discover why the fourth level in a BIP-44 path is called change, how it separates receive and internal addresses, and why it is never hardened." />
  <meta property="og:title" content="Change vs Receive Addresses – The Role of Level 4 | HD Wallet Path Explainer" />
  <meta property="og:description" content="Discover why the fourth level in a BIP-44 path is called change, how it separates receive and internal addresses, and why it is never hardened." />
  <meta property="og:url" content="{base}/blog/posts/post3" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout" style="padding-top: 50px;">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Change vs Receive Addresses – The Role of Level 4</p>
  </div>

  <article class="prose">
    <h1>Change vs Receive Addresses – The Role of Level 4</h1>

    <p class="post-meta">Published: February 14, 2026</p>

    <p>The fourth level in a standard BIP-44 derivation path is known as the change level. It uses only two possible values: zero or one. Zero represents external addresses, which are the ones you give to other people to receive funds. One represents internal addresses, also called change addresses, which your wallet automatically creates when it sends money and needs somewhere to put the leftover amount.</p>

    <p>This separation exists for privacy and organization. When you receive Bitcoin or Ethereum, the wallet shows you a fresh address from the external chain (change = 0). When you spend funds, the remaining balance goes to a new address on the internal chain (change = 1). Keeping these separate makes it harder for blockchain observers to link all your transactions together.</p>

    <h2>Why Change Is Never Hardened</h2>

    <p>Unlike the first three levels, the change level is not hardened. Hardening prevents parent-to-child derivation when only public keys are known, but for change addresses this protection is not needed. Wallets need to generate both external and internal addresses from the same account key without exposing private keys. Using non-hardened derivation here allows efficient scanning and balance checking without compromising the higher hardened levels.</p>

    <h3>How Wallets Use This Level</h3>
    <ul>
      <li>Receive address: m/44'/0'/0'/0/5 → external chain, sixth address</li>
      <li>Change address: m/44'/0'/0'/1/3 → internal chain, fourth address</li>
      <li>Most users only ever see external addresses</li>
      <li>Wallets manage internal addresses silently</li>
    </ul>

    <p>The explainer tool marks this level clearly and always rejects attempts to harden it. This enforces the standard and helps users understand why wallets behave the way they do when generating addresses.</p>

    <h2>FAQ</h2>

    <details>
      <summary>Do I ever need to give out a change address?</summary>
      <p>No. Change addresses are only used internally by the wallet. You should only share external (receive) addresses.</p>
    </details>

    <details>
      <summary>What happens if I use change = 1 by mistake?</summary>
      <p>Funds sent to that address are still safe, but it breaks the privacy model. Most wallets will not display or reuse those addresses for receiving.</p>
    </details>

    <details>
      <summary>Why do some wallets show many change addresses?</summary>
      <p>Every time you spend, a new change address is created. Over time this builds a list of internal addresses that hold your remaining balance after each transaction.</p>
    </details>

    <p class="italic-note">The following article dives deeper into how the final address index level creates fresh addresses for everyday use.</p>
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