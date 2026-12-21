/*---
description: jit basic/bug653672.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't crash

var regexp1 = /(?:(?=g))|(?:m).{2147483648,}/;
var regexp2 = /(?:(?=g)).{2147483648,}/;


;__ce.end(undefined);
