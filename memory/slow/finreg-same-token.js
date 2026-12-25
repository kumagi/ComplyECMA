/*---
title: 100,000 registrations with the same token
---*/
var fr = new FinalizationRegistry(function () {}),
  t = {};
for (var i = 0; i < 100000; i++) fr.register(t, i, t);
result = fr.unregister(t);
