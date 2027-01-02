/* Security test on our own store. Shows where this file runs, does nothing else. */
if (top === self && /^xenoids-sh4-us\.myshopify\.com$/.test(location.hostname)) alert(document.domain);
