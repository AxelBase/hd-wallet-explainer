<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | HD Wallet Derivation Path Explainer</title>
  <meta name="description" content="Read our privacy policy. This educational tool runs entirely in your browser and collects no personal data, usage information, or input content." />
  <meta property="og:title" content="Privacy Policy | HD Wallet Derivation Path Explainer" />
  <meta property="og:description" content="Read our privacy policy. This educational tool runs entirely in your browser and collects no personal data, usage information, or input content." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout" style="padding-top: 50px;">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: February 1, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>HD Wallet Derivation Path Explainer</strong>, a free, open educational web utility. This Privacy Policy explains how we handle information when you visit or use the tool. We are committed to the highest level of privacy protection.</p>

    <p><strong>This tool operates 100% client-side in your browser.</strong> No data you enter—derivation paths, examples, or any other input—is ever sent to our servers or any third party. We collect, store, and process <strong>zero personal information</strong> and <strong>zero usage data</strong>. This policy exists to be transparent and to confirm our strict no-collection stance.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>We do not collect any of the following:</p>
    <ul>
      <li><strong>Personal Identifiable Information (PII)</strong> — names, email addresses, wallet addresses, IP addresses, or any other identifier</li>
      <li><strong>Input Content</strong> — derivation paths you type or paste remain only in your browser memory</li>
      <li><strong>Technical Data</strong> — browser type, device information, operating system, screen resolution, or location</li>
      <li><strong>Analytics or Tracking Data</strong> — we do not use Google Analytics, Matomo, Plausible, cookies, pixels, or any tracking script</li>
      <li><strong>Logs or Server-Side Records</strong> — there is no backend; nothing is logged</li>
    </ul>

    <h2>3. How the Tool Works</h2>
    <p>All functionality—including path parsing, validation, visualization, and explanations—happens locally using JavaScript. When you:</p>
    <ul>
      <li>enter a derivation path → it is processed in memory only</li>
      <li>see the tree diagram → it is drawn with SVG in your browser</li>
      <li>receive error messages → they are generated client-side</li>
    </ul>
    <p><strong>No HTTP requests</strong> leave your device except for loading static assets (HTML, CSS, JS) from the hosting provider or public CDNs. These requests do not carry any personal or input data.</p>

    <h2>4. Third-Party Services & CDNs</h2>
    <p>We use public CDNs for Bootstrap and Bootstrap Icons. These requests are anonymous and do not include any user-specific information. No third-party analytics, advertising, or tracking services are embedded.</p>

    <h2>5. Cookies & Local Storage</h2>
    <p>The tool <strong>does not set cookies</strong>. It may use temporary browser memory or session storage for UI state (e.g., last entered path), but this is cleared when you close the tab or refresh.</p>

    <h2>6. Security & Responsibility</h2>
    <p>Because no data is transmitted or stored by us, the primary security consideration is on your device. We recommend:</p>
    <ul>
      <li>using a trusted, up-to-date browser</li>
      <li>avoiding public or shared computers when entering sensitive example paths</li>
      <li>never entering real seed phrases or private keys (the tool never asks for them)</li>
    </ul>

    <h2>7. Children’s Privacy</h2>
    <p>This educational tool is not directed to children under 13. We do not knowingly collect data from children.</p>

    <h2>8. Changes to This Policy</h2>
    <p>We may update this Privacy Policy. Changes will appear on this page with a new effective date. Continued use after changes constitutes acceptance.</p>

    <h2>9. Contact</h2>
    <p>For questions about this policy, contact us via the GitHub repository linked in the footer.</p>

    <p class="italic-note"><strong>By using this tool you acknowledge that no personal data is collected, stored, or shared.</strong></p>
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