<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'What Are Hierarchical Deterministic Wallets?',
      description: 'An introduction to HD wallets, master seeds, and why derivation paths are essential for generating unlimited addresses from a single backup phrase.'
    },
    {
      href: '/blog/posts/post2',
      title: 'Understanding the m/ Purpose / Coin Type Structure',
      description: 'Learn why the first three levels (purpose, coin type, account) are almost always hardened and what each segment actually represents in BIP-44.'
    },
    {
      href: '/blog/posts/post3',
      title: 'Change vs Receive Addresses – The Role of Level 4',
      description: 'Explains the difference between external (receive) and internal (change) addresses and why level 4 is never hardened in standard paths.'
    },
    {
      href: '/blog/posts/post4',
      title: 'How Address Indexes Work in Practice',
      description: 'A look at level 5 — how wallets increment this number to generate new receive addresses while keeping change addresses organized separately.'
    },
    {
      href: '/blog/posts/post5',
      title: 'Common Derivation Paths Compared – Legacy, SegWit, Native',
      description: 'Side-by-side comparison of m/44′, m/49′, m/84′ and m/86′ paths and what wallet types they correspond to (P2PKH, P2SH, bech32, taproot).'
    },
    {
      href: '/blog/posts/post6',
      title: 'Why Validation Rejects Non-Standard Hardening Patterns',
      description: 'Detailed explanation of why purpose, coin type and account should be hardened, and change & address index should not — with real security implications.'
    },
    {
      href: '/blog/posts/post7',
      title: 'Visualizing Paths – From Master to Final Address',
      description: 'How the interactive tree diagram helps you see the hierarchical structure, hardened vs non-hardened levels, and coin-type recognition at a glance.'
    }
  ];
</script>

<svelte:head>
  <title>Blog | HD Wallet Derivation Path Explainer</title>
  <meta
    name="description"
    content="Articles explaining derivation paths, BIP-44 structure, hardening rules, address types, and how to read HD wallet paths correctly."
  />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1><i class="bi bi-journal-richtext"></i> Blog: Derivation Path Insights</h1>
    <p class="subtitle">
      Clear explanations of how hierarchical deterministic wallets generate addresses,
      what every segment in a derivation path means, and how to interpret common patterns.
      <br /><br />
      All content is focused on understanding the standards — BIP-32, BIP-44, SLIP-44 and related conventions.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article →</span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 2.5rem;
    padding-bottom: 5rem;
    color: var(--color-text-main);
  }

  .blog-header {
    text-align: center;
    margin-bottom: 3.5rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 2.5rem;
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-radius: 16px;
    box-shadow: var(--glass-shadow);
    padding: 2rem 1.5rem;
  }

  .blog-header h1 {
    font-size: 2.8rem;
    margin-bottom: 1.25rem;
    color: var(--color-text-main);
    font-weight: 700;
  }

  .subtitle {
    font-size: 1.15rem;
    color: var(--color-text-muted);
    max-width: 760px;
    margin: 0 auto;
    line-height: 1.75;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.75rem;
  }

  .post-card {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: var(--glass-shadow);
    transition: transform 0.22s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.22s ease;
  }

  .post-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.12);
  }

  .post-card .card-body {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 1.75rem;
  }

  .post-title {
    font-size: 1.4rem;
    color: var(--color-accent);
    margin-bottom: 0.9rem;
    line-height: 1.4;
    font-weight: 600;
  }

  .post-description {
    color: var(--color-text-muted);
    flex-grow: 1;
    margin-bottom: 1.4rem;
    line-height: 1.6;
    font-size: 0.98rem;
  }

  .read-more {
    color: var(--color-accent);
    font-weight: 600;
    align-self: flex-start;
    transition: color 0.2s ease;
    font-size: 0.95rem;
  }

  .post-card:hover .read-more {
    color: var(--color-accent-hover);
  }
</style>