/*---
description: jit auto-regress/bug495843.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-fe91973cc783-linux
// Flags:
//
const [x]='';
for(;[] && false;){}

;__ce.end(undefined);
