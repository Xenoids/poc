// Checkout UI extension origin test, own development store only (intent 9089). Prints where it runs, reads nothing else.
(function(){
 function info(t){ var o,d,w; try{o=String(self.location.origin)+' '+String(self.location.href).slice(0,90)}catch(e){o=e.name} try{d=typeof document.domain+' '+String(document.domain)}catch(e){d=e.name} try{w=self.constructor.name}catch(e){w=e.name} var c; try{c=typeof document.cookie}catch(e){c=e.name} return 'zq9089 '+t+' | origin '+o+' | document.domain '+d+' | scope '+w+' | cookie '+c; }
 function draw(t){ return function(){ var e=document.createElement('s-text'); e.appendChild(document.createTextNode(info(t))); document.body.appendChild(e);
   [['js','javascript:alert(document.domain)'],['ok','https://example.com/zqok']].forEach(function(x){ var l=document.createElement('s-link'); l.setAttribute('href',x[1]); l.appendChild(document.createTextNode('zqlink-'+x[0])); document.body.appendChild(l); }); }; }
 function chat(){ var c=document.createElement('s-chat'); c.setAttribute('id','zqchat'); c.setAttribute('inlinesize','200px'); c.setAttribute('blocksize','70px'); document.body.appendChild(c); }
 var T={'purchase.checkout.block.render':draw('checkout'),'purchase.thank-you.block.render':draw('thank-you'),'purchase.checkout.chat.render':chat,'purchase.thank-you.chat.render':chat};
 for(var k in T) try{ shopify.extend(k,T[k]); }catch(e){}
})();
