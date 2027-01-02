// Checkout UI extension origin test, own development store only (intent 9089). Reports only the origin it runs on.
(function(){
 var o,d,l; try{o=String(self.location.origin)}catch(e){o=e.name} try{d=typeof document==='undefined'?'nodoc':typeof document.domain}catch(e){d=e.name} try{l=String(self.location.href).slice(0,40)}catch(e){l=e.name}
 var q='zq9089=load&origin='+encodeURIComponent(o)+'&domain='+encodeURIComponent(d)+'&href='+encodeURIComponent(l)+'&win='+(typeof window)+'&imp='+(typeof importScripts);
 try{ fetch('https://xenoids.github.io/poc/p/hqw86g5mxr/mark.js?'+q).catch(function(){}); }catch(e){}
 function draw(t){ return function(){ try{ fetch('https://xenoids.github.io/poc/p/hqw86g5mxr/mark.js?'+q.replace('=load','=render-'+t)).catch(function(){}); }catch(e){} var e=document.createElement('s-text'); e.appendChild(document.createTextNode('zq9089 '+t+' | origin '+o)); document.body.appendChild(e); }; }
 ['purchase.checkout.block.render','purchase.checkout.header.render-after','purchase.checkout.footer.render-after','purchase.checkout.actions.render-before','purchase.checkout.cart-line-list.render-after','purchase.checkout.reductions.render-before','purchase.checkout.contact.render-after'].forEach(function(k){ try{ shopify.extend(k,draw(k)); }catch(e){} });
})();
