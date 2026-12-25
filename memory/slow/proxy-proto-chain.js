/*---
title: for-in through 401 proxies
---*/
var b = { hit: 1 },
  cur = b;
for (var i = 0; i < 401; i++) {
  var t = {};
  Object.setPrototypeOf(t, cur);
  cur = new Proxy(t, {});
}
var n = 0;
for (var k in cur) n++;
result = n + ":" + b.isPrototypeOf(cur);
