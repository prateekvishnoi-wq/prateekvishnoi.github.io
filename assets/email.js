// Email links are written in the HTML as "name [at] domain [dot] ac [dot] in"
// with no "@" or "mailto:" in the page source, so simple address-harvesting
// bots do not find them. This script makes them clickable for visitors.
document.querySelectorAll('a.js-email').forEach(function (link) {
  var address = link.dataset.user + '@' + link.dataset.domain;
  link.href = 'mailto:' + address;
  link.setAttribute('aria-label', 'Email ' + address.replace('@', ' at '));
});
