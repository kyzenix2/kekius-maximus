/* =========================================================
   Kekius Maximus ($KM) - Ethereum site config
   To go live, edit ONLY this file:
     - CA:     set to the Ethereum ERC-20 address, e.g. "0x..."  (keep "TBA" until confirmed)
     - X_URL:  official X account URL   (leave "" to keep hidden)
     - TG_URL: official Telegram URL    (leave "" to keep hidden)
   Trade / explorer links switch to the token automatically once CA is a valid 0x address.
   ========================================================= */
window.KM_CONFIG = {
  NAME: "Kekius Maximus",
  TICKER: "KM",
  CHAIN: "Ethereum",
  CHAIN_ID: 1,
  SITE_URL: "https://kekiusmaximus.lol",

  CA: "0x4131e85e7715890cc0237a801b6db9b764369FDd",
  X_URL: "https://x.com/kekius_onX",
  TG_URL: "",

  // Ethereum links
  UNISWAP_BASE: "https://app.uniswap.org/swap?chain=mainnet",
  ETHERSCAN_BASE: "https://etherscan.io/token/",
  DEXSCREENER_BASE: "https://dexscreener.com/ethereum/"
};
