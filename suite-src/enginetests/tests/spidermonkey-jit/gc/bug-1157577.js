/*---
description: jit gc/bug-1157577.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
x = evalcx('');
gcslice(10);
for (var p in x) {}


;__ce.end(undefined);
