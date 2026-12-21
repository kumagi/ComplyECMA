/*---
description: jit basic/bug842482.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var g = newGlobal();
new g.DataView(new g.ArrayBuffer());

;__ce.end(undefined);
