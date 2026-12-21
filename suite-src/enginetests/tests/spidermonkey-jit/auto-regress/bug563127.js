/*---
description: jit auto-regress/bug563127.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-985cdfad1c7e-linux
// Flags: -j
//
function a() {}
a();
for(var j=0;j<3;++j){ evalcx("lazy");}

;__ce.end(undefined);
