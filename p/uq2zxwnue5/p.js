// Security test on our own stores only. Shows the page's domain, reads and changes nothing.
if (/^xenoids-sh4-(a|b|us)\.myshopify\.com$/.test(location.hostname)) alert(document.domain);
