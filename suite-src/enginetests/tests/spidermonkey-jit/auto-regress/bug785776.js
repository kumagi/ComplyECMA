/*---
description: jit auto-regress/bug785776.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-e08a67884b9b-linux
// Flags: -m -n -a
//
load(libdir + 'asserts.js');
// has no @@iterator property
assertThrowsInstanceOf(() => {function f([x]){}f(DataView.prototype)}, TypeError);

;__ce.end(undefined);
