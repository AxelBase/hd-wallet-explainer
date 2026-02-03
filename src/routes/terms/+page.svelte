<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | HD Wallet Derivation Path Explainer</title>
  <meta name="description" content="Read the terms of use for the HD Wallet Derivation Path Explainer. This is a free educational tool provided as-is with no warranties." />
  <meta property="og:title" content="Terms and Conditions | HD Wallet Derivation Path Explainer" />
  <meta property="og:description" content="Read the terms of use for the HD Wallet Derivation Path Explainer. This is a free educational tool provided as-is with no warranties." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout" style="padding-top: 50px;">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: February 11, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>HD Wallet Derivation Path Explainer</strong> (the "Tool"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree, you must not use the Tool. These Terms may be updated; continued use after changes constitutes acceptance.</p>

    <h2>2. Description of the Tool</h2>
    <p>The Tool is a free, client-side, educational web utility that helps users understand <strong>hierarchical deterministic (HD) wallet derivation paths</strong> according to BIP-32, BIP-44, and related standards. It parses paths, visualizes hierarchy, explains levels, and validates against common conventions. <strong>No real keys, seeds, or cryptographic operations are performed.</strong></p>

    <h2>3. No Financial or Investment Advice</h2>
    <p><strong>The Tool is for educational purposes only.</strong> It does not provide financial, investment, tax, legal, or wallet-recovery advice. Do not use information from the Tool to make financial decisions. Cryptocurrency involves significant risk of loss. Always verify paths and recovery procedures with official wallet documentation.</p>

    <h2>4. No Warranty – Use at Your Own Risk</h2>
    <p>The Tool is provided "as is" and "as available" <strong>without any warranties</strong>, express or implied, including but not limited to warranties of accuracy, reliability, fitness for a particular purpose, or non-infringement. We do not guarantee that the Tool will be error-free, uninterrupted, or suitable for your needs.</p>

    <h2>5. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, we shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages arising from your use of or inability to use the Tool, even if advised of the possibility of such damages. This includes any loss related to misinterpreted path information, wallet misconfiguration, or incorrect assumptions.</p>

    <h2>6. User Responsibilities</h2>
    <p>You agree to:</p>
    <ul>
      <li>use the Tool only for lawful, educational purposes</li>
      <li><strong>never enter real seed phrases, private keys, or sensitive wallet data</strong> into the Tool</li>
      <li>verify any path information against official wallet sources before use</li>
      <li>not rely solely on the Tool for wallet recovery or security decisions</li>
    </ul>

    <h2>7. Intellectual Property</h2>
    <p>The Tool, its design, text, diagrams, and explanations are provided under an open license (see GitHub repository for details). You may not use our branding or claim affiliation without permission.</p>

    <h2>8. Third-Party Links & Resources</h2>
    <p>The Tool may reference external standards (BIP-32, BIP-44, SLIP-44) or link to documentation. We are not responsible for the content or availability of third-party sites.</p>

    <h2>9. Termination</h2>
    <p>We may discontinue or restrict access to the Tool at any time without notice or liability.</p>

    <h2>10. Governing Law</h2>
    <p>These Terms are governed by the laws of South Africa. Any disputes shall be resolved in the courts of Gauteng.</p>

    <h2>11. Contact</h2>
    <p>Questions about these Terms should be directed via the GitHub repository linked in the footer.</p>

    <p class="italic-note"><strong>By using this Tool you acknowledge that it is an educational resource only and accept all risks associated with cryptocurrency wallet management.</strong></p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 820px;
    padding-top: 2.5rem;
    padding-bottom: 5rem;
    color: var(--color-text-main);
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.75rem;
    font-size: 0.95rem;
    color: var(--color-text-muted);
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    padding: 0.85rem 1.5rem;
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
    margin-bottom: 2.5rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 1.25rem;
  }

  .prose h1,
  .prose h2{
    color: var(--color-text-main);
  }

  .prose h1 {
    font-size: 2.75rem;
    margin-bottom: 0.75rem;
    font-weight: 700;
  }

  .prose h2 {
    margin-top: 3rem;
    margin-bottom: 1.25rem;
    font-size: 2rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 0.75rem;
  }

  .prose p {
    color: var(--color-text-main);
    margin-bottom: 1.5rem;
    font-size: 1.05rem;
  }

  .prose ul {
    list-style-type: none;
    padding-left: 1.6rem;
    margin-bottom: 1.75rem;
  }

  .prose ul li {
    position: relative;
    padding-left: 1.9rem;
    margin-bottom: 0.85rem;
    color: var(--color-text-main);
  }

  .prose ul li::before {
    content: '→';
    position: absolute;
    left: 0;
    color: var(--color-accent);
    font-weight: bold;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--color-text-muted);
    text-align: center;
    margin-top: 3.75rem;
    padding: 1.5rem;
    background: var(--glass-bg);
    border-radius: 12px;
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-shadow);
  }
</style>