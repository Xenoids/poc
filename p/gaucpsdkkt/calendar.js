// Security test, finding 5556, CONTROL. Loaded in the same way as the attack script, but it presses no key and reads nothing.
if (location.host === 'xenoids-sh4-c.myshopify.com') document.documentElement.setAttribute('data-zq5556-control', 'loaded');
