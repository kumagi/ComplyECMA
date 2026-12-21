/*---
description: jit basic/bug563125.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var array = new Array(4294967295);
for (var j = 0; j < 9; ++j) { '' + array.length; }

// Don't assert.


;__ce.end(undefined);
