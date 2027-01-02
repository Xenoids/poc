// Security test 6676. Shows one alert on our own test stores. Reads, changes and sends nothing.
if (/^xenoids-sh4-(a|b|c|us)\.myshopify\.com$/.test(location.hostname) && top === self && !self.zq6676) {
  self.zq6676 = 1;
  alert(document.domain);
}
