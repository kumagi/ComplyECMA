/*---
description: jit arrow-functions/associativity-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Arrow right-associativity with +=

var s = "";
s += x => x.name;
assertEq(s, "x => x.name");

;__ce.end(undefined);
