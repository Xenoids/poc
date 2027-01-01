// Demonstrates whether a checkout UI extension named by a link may set a javascript: address. Own test store only.
(function () {
  function r(root) {
    var U = 'javascript:alert(document.domain)';
    var k = [];
    try { k.push(root.createComponent('Link', { to: U }, 'zqlink-js')); } catch (e) {}
    try { k.push(root.createComponent('Link', { to: 'https://example.com/zqcontrol' }, 'zqlink-control')); } catch (e) {}
    try { k.push(root.createComponent('Button', { to: U }, 'zqbutton-js')); } catch (e) {}
    try { k.push(root.createComponent('Button', { to: 'java\nscript:alert(document.domain)' }, 'zqbutton-nl')); } catch (e) {}
    k.forEach(function (c) { root.appendChild(c); });
    root.mount();
  }
  var s = self.shopify || self.Shopify;
  s.extend('purchase.checkout.block.render', r);
})();
