<!-- src/lib/components/PathNode.svelte -->
<script>
  export let node;
  export let x = 0;
  export let y = 0;
</script>

<g transform="translate({x}, {y})" class="node-group">
  <rect 
    x="-100" y="-35" width="200" height="70" rx="12"
    fill={node.hardened ? '#e7f1ff' : '#f8f9fa'}
    stroke={node.hardened ? '#4dabf7' : '#ced4da'}
    stroke-width="2"
    filter="url(#shadow)"
  />
  <text x="0" y="-8" text-anchor="middle" font-weight="600" font-size="15" fill="#343a40">
    {node.level}
  </text>
  <text x="0" y="14" text-anchor="middle" font-size="18" font-weight="bold"
        fill={node.hardened ? '#1a73e8' : '#495057'}>
    {node.value !== null ? node.value + (node.hardened ? "'" : '') : 'master'}
  </text>
  <title>{node.desc}</title>
</g>

<style>
  .node-group {
    cursor: pointer;
    transition: transform 0.2s ease;
  }
  .node-group:hover {
    transform: scale(1.08);
  }
</style>