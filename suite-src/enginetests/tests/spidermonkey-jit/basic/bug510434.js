/*---
description: jit basic/bug510434.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var f = function(){ var arguments = 3; for (var j=0;j<4;++j) print(arguments); };
f();

;__ce.end(undefined);
