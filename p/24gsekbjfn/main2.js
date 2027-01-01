// Demonstrates whether a checkout UI extension named by a link may set a javascript: address. Own test store only.
(function () {
  var U = 'javascript:alert(document.domain)';
  function add(tag, attrs, text) {
    var e = document.createElement(tag);
    Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    e.textContent = text;
    document.body.appendChild(e);
  }
  shopify.extend('purchase.checkout.block.render', function () {
    add('s-text', {}, 'zqtext-drawn');
    add('s-link', { href: 'https://example.com/zqcontrol' }, 'zqlink-control');
    add('s-link', { href: U }, 'zqlink-js');
    add('s-link', { href: 'java\nscript:alert(document.domain)' }, 'zqlink-nl');
    add('s-button', { href: U }, 'zqbutton-js');
    add('s-clickable', { href: U }, 'zqclickable-js');
  });
})();
