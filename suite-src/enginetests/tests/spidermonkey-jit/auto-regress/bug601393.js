/*---
description: jit auto-regress/bug601393.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-0230a9e80c1f-linux
// Flags: -m
//
var code = "(function(){ function eval(){} function eval(){} ";
for (var i = 0; i < 2048; ++i) {
	code += " try{}catch(e){}";
}
code += " })()"
eval(code);

;__ce.end(undefined);
