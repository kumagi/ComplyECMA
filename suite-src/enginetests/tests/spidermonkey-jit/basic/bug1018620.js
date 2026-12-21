/*---
description: jit basic/bug1018620.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

String.prototype.search = evalcx('').String.prototype.search;
''.search(/()/);
gcPreserveCode();
gc(this);

;__ce.end(undefined);
