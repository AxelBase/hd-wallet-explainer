<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>How Address Indexes Work in Practice | HD Wallet Path Explainer</title>
  <meta name="description" content="Understand the final level of a BIP-44 derivation path — the address index. See how wallets use it to generate fresh addresses while maintaining organization and privacy." />
  <meta property="og:title" content="How Address Indexes Work in Practice | HD Wallet Path Explainer" />
  <meta property="og:description" content="Understand the final level of a BIP-44 derivation path — the address index. See how wallets use it to generate fresh addresses while maintaining organization and privacy." />
  <meta property="og:url" content="{base}/blog/posts/post4" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout" style="padding-top: 50px;">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>How Address Indexes Work in Practice</p>
  </div>

  <article class="prose">
    <h1>How Address Indexes Work in Practice</h1>

    <p class="post-meta">Published: February 16, 2026</p>

    <p>The last level in a standard BIP-44 derivation path is the address index. This is a simple non-hardened number that starts at zero and increases every time the wallet needs a new address. It is the part most users interact with indirectly when they click generate new address in their wallet application. Each increment creates a completely new public-private key pair following the same path prefix, ensuring funds sent to different addresses remain separate on the blockchain.</p>

    <p>For receive addresses, wallets usually follow a gap limit rule. They generate and monitor a certain number of consecutive unused addresses, often twenty. If the user receives funds to one of them, the wallet prepares the next unused one in the sequence. This prevents address reuse, which improves privacy because repeated use of the same address makes it easier to link transactions across the public ledger.</p>

    <h2>Address Index on External vs Internal Chains</h2>

    <p>The address index behaves independently on the external chain (change equals zero) and the internal chain (change equals one). This means you can have address index five on external for receiving payments and address index five on internal for receiving change from a previous spend. The two chains never overlap, keeping receive and change addresses clearly separated even if the index numbers look the same.</p>

    <h3>Practical Examples</h3>
    <ul>
      <li>First receive address: m/44'/0'/0'/0/0</li>
      <li>Second receive address: m/44'/0'/0'/0/1</li>
      <li>First change address after a spend: m/44'/0'/0'/1/0</li>
      <li>Wallets usually skip ahead if some addresses already have history</li>
    </ul>

    <p>In the visualizer you can input paths with higher address indexes and see how the tree extends naturally. The tool also prevents hardening on this level to match real-world wallet behavior and avoid confusion when users read exported paths or documentation.</p>

    <h2>FAQ</h2>

    <details>
      <summary>Do I need to track address indexes manually?</summary>
      <p>No. Modern wallets handle this automatically. You only see fresh receive addresses when needed.</p>
    </details>

    <details>
      <summary>What is the gap limit?</summary>
      <p>It is the number of consecutive empty addresses a wallet scans ahead. If you receive to an address beyond the gap, older software might miss it until you increase the gap manually.</p>
    </details>

    <details>
      <summary>Can address indexes go very high?</summary>
      <p>Technically yes, up to over four billion. In practice wallets rarely exceed a few thousand because they reuse patterns efficiently.</p>
    </details>

    <p class="italic-note">Next article compares the most common path variations used by different wallet types today.</p>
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