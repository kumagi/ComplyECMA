/*---
description: sm js1_7/extensions/regress-589112.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_7-shell.js, sm-shell.js]
flags: [noStrict]
---*/

f = eval("(function(){return x=Iterator(/x/)})")
for (a in f()) {}
for (d in x) {}

reportCompare(0, 0, "");

;__ce.end(undefined);
