<script>
  import { base } from '$app/paths';
  import { buildTree } from '$lib/derivationLogic';
  import { fly, fade, slide, draw } from 'svelte/transition';
  import { quintOut } from 'svelte/easing';
  import { onMount } from 'svelte';

  let path = "m/44'/60'/0'/0/0";
  let treeData = [];
  let errorMessage = '';
  let suggestion = '';
  let mounted = false;

  onMount(() => {
    mounted = true;
    visualize();
  });

  function visualize() {
    const result = buildTree(path.trim());
    if (result.error) {
      errorMessage = result.error;
      suggestion = result.suggestion || "Try a standard path like m/44'/60'/0'/0/0";
      treeData = [];
    } else {
      errorMessage = '';
      suggestion = '';
      treeData = result;
    }
  }
</script>

<div class="visualizer-container">
  {#if mounted}
    <div class="content-wrapper" in:fade={{ duration: 800 }}>

      <div class="text-center mb-5" in:fly={{ y: -30, duration: 1000, delay: 200 }}>
        <h1 class="display-4 fw-bold text-gradient">Path Visualizer</h1>
        <p class="subtitle">Mapping the hierarchical flow of deterministic keys.</p>
      </div>

      <div class="glass-card mb-5" in:fly={{ y: 20, duration: 1000, delay: 400 }}>
        <form on:submit|preventDefault={visualize}>
          <div class="input-group input-group-lg premium-input-group">
            <span class="input-group-text border-0 bg-transparent ps-4">
              <i class="bi bi-cpu-fill pulse-icon"></i>
            </span>

            <input
              type="text"
              class="form-control premium-input"
              bind:value={path}
              placeholder="m/44'/60'/0'/0/0"
            />

            <button class="btn btn-accent px-5" type="submit">
              Visualize <i class="bi bi-diagram-3-fill ms-2"></i>
            </button>
          </div>
        </form>
      </div>

      {#if !errorMessage && treeData.length > 0}
        <div class="glass-card mb-5">
          <svg
            width="100%"
            height="{Math.max(500, treeData.length * 140 + 50)}"
            viewBox="0 0 1000 {Math.max(500, treeData.length * 140 + 50)}"
            class="visualization-svg"
          >
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="var(--color-accent)" stop-opacity="0.2" />
                <stop offset="100%" stop-color="var(--color-accent)" stop-opacity="1" />
              </linearGradient>

              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="var(--color-accent)" />
              </marker>
            </defs>

            {#each treeData as node, i}
              {#if i > 0}
                <path
                  in:draw={{ duration: 900, delay: i * 180, easing: quintOut }}
                  d="M 500,{(i - 1) * 140 + 90} L 500,{i * 140 + 15}"
                  fill="none"
                  stroke="url(#lineGrad)"
                  stroke-width="3"
                  marker-end="url(#arrowhead)"
                />
              {/if}

              <g
                class="node-group {node.hardened ? 'hardened' : 'standard'}"
                transform="translate(500, {i * 140 + 55})"
                in:fly={{ y: 30, opacity: 0, delay: i * 150 }}
              >
                <rect x="-120" y="-35" width="240" height="70" rx="35" />

                <text y="-8" text-anchor="middle" class="node-label">
                  {node.level}
                </text>

                <text y="15" text-anchor="middle" class="node-value">
                  {node.value !== null ? node.value + (node.hardened ? "'" : '') : 'master'}
                </text>
              </g>
            {/each}
          </svg>
        </div>
      {/if}

<div class="mt-5 d-flex justify-content-center gap-4 flex-wrap">
  <a
    href="{base}/"
    class="btn glass-btn d-inline-flex align-items-center px-5 py-3"
  >
    <i class="bi bi-house-door-fill me-2 fs-5"></i>
    Back to Home
  </a>

  <a
    href="{base}/explainer"
    class="btn glass-btn d-inline-flex align-items-center px-5 py-3"
  >
    <i class="bi bi-lightbulb-fill me-2 fs-5"></i>
    Learn How It Works
  </a>
</div>

<style>
  .glass-btn {
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: 50px;
    color: var(--color-text-main);
    font-weight: 600;
    transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: var(--glass-shadow);
    min-width: 220px;
    text-align: center;
  }

  .glass-btn:hover,
  .glass-btn:focus {
    transform: translateY(-3px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
    background: rgba(var(--glass-bg), 0.85);
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  .glass-btn:active {
    transform: translateY(0);
    box-shadow: var(--glass-shadow);
  }

  @media (max-width: 576px) {
    .glass-btn {
      min-width: 100%;
      margin-bottom: 1rem;
    }
  }
</style>
    </div>
  {/if}
</div>

<style>
  .visualizer-container {
    min-height: 100vh;
    padding: 80px 20px;
  }

  .content-wrapper {
    max-width: 900px;
    margin: 0 auto;
  }

  .subtitle {
    color: var(--color-text-muted);
  }

  /* INPUT */
  .premium-input-group {
    background: var(--input-bg);
    border-radius: 50px;
    padding: 8px;
    border: 1px solid var(--glass-border);
  }

  .premium-input {
    border: none !important;
    background: transparent;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 600;
    color: var(--color-text-main);
  }

  .btn-accent {
    background: var(--color-accent);
    color: #fff;
    border-radius: 50px;
    font-weight: 600;
    border: none;
  }

  /* SVG NODES */
  .node-group rect {
    stroke-width: 2.5;
  }

  .node-group.standard rect {
    fill: var(--glass-bg);
    stroke: var(--color-accent);
  }

  .node-group.hardened rect {
    fill: var(--color-accent);
    stroke: var(--color-accent);
  }

  /* TEXT CONTRAST — FIXED */
  .node-group.standard .node-label {
    fill: var(--color-text-muted);
  }

  .node-group.standard .node-value {
    fill: var(--color-text-main);
  }

  .node-group.hardened .node-label {
    fill: rgba(255, 255, 255, 0.75);
  }

  .node-group.hardened .node-value {
    fill: #ffffff;
  }

  .node-label {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .node-value {
    font-size: 19px;
    font-weight: 800;
    font-family: 'JetBrains Mono', monospace;
  }

  .pulse-icon {
    color: var(--color-accent);
    animation: float 3s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }
</style>