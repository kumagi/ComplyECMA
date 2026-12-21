/*---
description: jit auto-regress/bug776314.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-defbe00ca091-linux
// Flags:
//
if (typeof disassemble == 'function') {
  disassemble(eval(("(function(){(a for each (e in b));})")));
}

;__ce.end(undefined);
