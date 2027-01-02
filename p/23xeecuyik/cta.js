// Security test, finding 6138, CONTROL. Our own development store only. Loads in the editor preview, presses no key, reads nothing.
(() => {
  if (location.host !== 'xenoids-sh4-us.myshopify.com') return;
  const b = document.currentScript && document.currentScript.parentElement, tidy = () => b && b.childNodes.forEach(x => { if (x.nodeType === 3) x.data = x.data.replace(/[ \u200b]+/g, ' '); });
  tidy(); setTimeout(tidy, 500);
  document.documentElement.dataset.zq6138 = 'loaded, no key pressed';
})();