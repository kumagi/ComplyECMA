/*---
description: jit basic/bindname-in-strict-eval.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [onlyStrict]
---*/
'use strict';
eval("var i = 0; var end = 9; for(var j = 0; j < end; i++, j++) { i = 0; }");
print("done");

;__ce.end(undefined);
