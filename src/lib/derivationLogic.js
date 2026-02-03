// src/lib/derivationLogic.js
// Centralized logic for HD wallet derivation paths (BIP-32/44)
// Updated: stricter validation + professional, educational error messages

const coinTypes = {
  0: 'Bitcoin (BTC)',
  1: 'Testnet (all coins)',
  60: 'Ethereum (ETH)',
  61: 'Ethereum Classic (ETC)',
  714: 'Binance Coin (BNB)',
  118: 'Cosmos (ATOM)',
  195: 'TRON (TRX)',
  // extend as needed
};

export function getExplanations() {
  return [
    { level: 'm',     desc: 'Master node – root of the entire HD wallet tree, derived from the seed phrase + optional passphrase.' },
    { level: 'purpose',   desc: "Hardened purpose field – usually 44' for BIP-44 compatible wallets (multi-coin multi-account standard)." },
    { level: 'coin_type', desc: "Hardened coin type – SLIP-44 registered number (e.g. 0' = Bitcoin, 60' = Ethereum)." },
    { level: 'account',   desc: "Hardened account index – allows multiple independent accounts (starts at 0')." },
    { level: 'change',    desc: 'Non-hardened change – 0 = external/receive addresses, 1 = internal/change addresses.' },
    { level: 'address_index', desc: 'Non-hardened address index – sequential number for generating new addresses (0,1,2…).' }
  ];
}

export function getDefaultPaths() {
  return [
    "m/44'/0'/0'/0/0",   // Bitcoin legacy P2PKH
    "m/44'/60'/0'/0/0",  // Ethereum
    "m/49'/0'/0'/0/0",   // Bitcoin nested SegWit (P2SH)
    "m/84'/0'/0'/0/0"    // Bitcoin native SegWit (bech32)
  ];
}

export function parsePath(path) {
  path = (path || '').trim();

  if (!path) {
    throw new Error(
      "No derivation path entered.\n\n" +
      "Example of a valid path:\n" +
      "m/44'/60'/0'/0/0"
    );
  }

  if (!path.startsWith('m/')) {
    throw new Error(
      "Every derivation path must start with 'm/' (the master node).\n\n" +
      "Correct example: m/44'/0'/0'/0/0"
    );
  }

  // Must have at least one segment after m/
  const segmentRegex = /^m(\/[0-9]+'?)+$/;
  if (!segmentRegex.test(path)) {
    throw new Error(
      "Invalid path format.\n\n" +
      "Allowed pattern: m/ followed by one or more segments of numbers,\n" +
      "where hardened levels end with a single quote (')\n\n" +
      "Valid example: m/44'/0'/0'/0/0\n" +
      "Invalid examples: m/44/0/0, m/abc, m/44'/60"
    );
  }

  const parts = path.slice(2).split('/');
  const explanations = getExplanations().slice(1); // skip master

  const nodes = [{
    level: 'm',
    value: null,
    hardened: false,
    desc: getExplanations()[0].desc
  }];

  parts.forEach((segment, index) => {
    const hardened = segment.endsWith("'");
    const valueStr = hardened ? segment.slice(0, -1) : segment;

    const value = Number(valueStr);
    if (!Number.isInteger(value) || value < 0) {
      throw new Error(
        `Invalid number in segment '${segment}'.\n\n` +
        "Each level must be a non-negative integer.\n" +
        "(Hardened levels end with ' )"
      );
    }

    // Educational hardening enforcement (BIP-44 recommendation)
    if (index === 0 && !hardened) {
      throw new Error(
        "The purpose level (first after m/) should be hardened.\n\n" +
        "Standard BIP-44 uses: 44'\n" +
        "Example: m/44'/..."
      );
    }

    if (index === 1 && !hardened) {
      throw new Error(
        "The coin type level should be hardened (per BIP-44/SLIP-44).\n\n" +
        "Examples: 0' (Bitcoin), 60' (Ethereum)\n" +
        "Correct: m/44'/60'/..."
      );
    }

    if (index === 2 && !hardened) {
      throw new Error(
        "The account level should be hardened.\n\n" +
        "This allows secure separation of accounts.\n" +
        "Example: m/44'/60'/0'/..."
      );
    }

    if (index === 3 && hardened) {
      throw new Error(
        "The change level should NOT be hardened.\n\n" +
        "Use 0 for external (receive) addresses\n" +
        "Use 1 for internal (change) addresses\n" +
        "Example: .../0/..."
      );
    }

    if (index === 4 && hardened) {
      throw new Error(
        "The address index level should NOT be hardened.\n\n" +
        "It is used to generate sequential addresses (0, 1, 2, ...)\n" +
        "Example: .../0/5"
      );
    }

    // Reasonable value limits (BIP-32 child key derivation limits)
    const MAX_HARDENED   = 2147483647;  // 2³¹ - 1
    const MAX_NON_HARDENED = 4294967295; // 2³² - 1

    if (hardened && value > MAX_HARDENED) {
      throw new Error(
        `Hardened index too large: ${value}\n\n` +
        `Maximum allowed hardened index is ${MAX_HARDENED} (2³¹ - 1).\n` +
        "This is a BIP-32 limitation."
      );
    }

    if (!hardened && value > MAX_NON_HARDENED) {
      throw new Error(
        `Non-hardened index too large: ${value}\n\n` +
        `Maximum allowed non-hardened index is ${MAX_NON_HARDENED} (2³² - 1).\n` +
        "This is a BIP-32 limitation."
      );
    }

    let desc = explanations[index]?.desc ?? 'Custom / non-standard level (extended path)';
    if (index === 1 && coinTypes[value] !== undefined) {
      desc += ` — commonly used for ${coinTypes[value]}`;
    }

    nodes.push({
      level: explanations[index]?.level ?? `level-${index + 2}`,
      value,
      hardened,
      desc
    });
  });

  return nodes;
}

export function buildTree(path) {
  try {
    const nodes = parsePath(path);
    return nodes.map((node, i) => ({
      ...node,
      id: i,
      parentId: i > 0 ? i - 1 : null
    }));
  } catch (err) {
    return {
      error: err.message,
      suggestion: "Try one of these valid examples:\n" + getDefaultPaths().slice(0, 2).join("\n")
    };
  }
}