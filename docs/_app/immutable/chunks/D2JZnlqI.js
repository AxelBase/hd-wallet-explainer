const m={0:"Bitcoin (BTC)",1:"Testnet (all coins)",60:"Ethereum (ETH)",61:"Ethereum Classic (ETC)",714:"Binance Coin (BNB)",118:"Cosmos (ATOM)",195:"TRON (TRX)"};function u(){return[{level:"m",desc:"Master node – root of the entire HD wallet tree, derived from the seed phrase + optional passphrase."},{level:"purpose",desc:"Hardened purpose field – usually 44' for BIP-44 compatible wallets (multi-coin multi-account standard)."},{level:"coin_type",desc:"Hardened coin type – SLIP-44 registered number (e.g. 0' = Bitcoin, 60' = Ethereum)."},{level:"account",desc:"Hardened account index – allows multiple independent accounts (starts at 0')."},{level:"change",desc:"Non-hardened change – 0 = external/receive addresses, 1 = internal/change addresses."},{level:"address_index",desc:"Non-hardened address index – sequential number for generating new addresses (0,1,2…)."}]}function f(){return["m/44'/0'/0'/0/0","m/44'/60'/0'/0/0","m/49'/0'/0'/0/0","m/84'/0'/0'/0/0"]}function w(s){if(s=(s||"").trim(),!s)throw new Error(`No derivation path entered.

Example of a valid path:
m/44'/60'/0'/0/0`);if(!s.startsWith("m/"))throw new Error(`Every derivation path must start with 'm/' (the master node).

Correct example: m/44'/0'/0'/0/0`);if(!/^m(\/[0-9]+'?)+$/.test(s))throw new Error(`Invalid path format.

Allowed pattern: m/ followed by one or more segments of numbers,
where hardened levels end with a single quote (')

Valid example: m/44'/0'/0'/0/0
Invalid examples: m/44/0/0, m/abc, m/44'/60`);const l=s.slice(2).split("/"),t=u().slice(1),d=[{level:"m",value:null,hardened:!1,desc:u()[0].desc}];return l.forEach((a,e)=>{const n=a.endsWith("'"),p=n?a.slice(0,-1):a,r=Number(p);if(!Number.isInteger(r)||r<0)throw new Error(`Invalid number in segment '${a}'.

Each level must be a non-negative integer.
(Hardened levels end with ' )`);if(e===0&&!n)throw new Error(`The purpose level (first after m/) should be hardened.

Standard BIP-44 uses: 44'
Example: m/44'/...`);if(e===1&&!n)throw new Error(`The coin type level should be hardened (per BIP-44/SLIP-44).

Examples: 0' (Bitcoin), 60' (Ethereum)
Correct: m/44'/60'/...`);if(e===2&&!n)throw new Error(`The account level should be hardened.

This allows secure separation of accounts.
Example: m/44'/60'/0'/...`);if(e===3&&n)throw new Error(`The change level should NOT be hardened.

Use 0 for external (receive) addresses
Use 1 for internal (change) addresses
Example: .../0/...`);if(e===4&&n)throw new Error(`The address index level should NOT be hardened.

It is used to generate sequential addresses (0, 1, 2, ...)
Example: .../0/5`);const i=2147483647,c=4294967295;if(n&&r>i)throw new Error(`Hardened index too large: ${r}

Maximum allowed hardened index is ${i} (2³¹ - 1).
This is a BIP-32 limitation.`);if(!n&&r>c)throw new Error(`Non-hardened index too large: ${r}

Maximum allowed non-hardened index is ${c} (2³² - 1).
This is a BIP-32 limitation.`);let h=t[e]?.desc??"Custom / non-standard level (extended path)";e===1&&m[r]!==void 0&&(h+=` — commonly used for ${m[r]}`),d.push({level:t[e]?.level??`level-${e+2}`,value:r,hardened:n,desc:h})}),d}function v(s){try{return w(s).map((l,t)=>({...l,id:t,parentId:t>0?t-1:null}))}catch(o){return{error:o.message,suggestion:`Try one of these valid examples:
`+f().slice(0,2).join(`
`)}}}export{v as b,u as g};
