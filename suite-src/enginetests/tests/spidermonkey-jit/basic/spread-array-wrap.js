/*---
description: jit basic/spread-array-wrap.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-lib-eqArrayHelper.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "eqArrayHelper.js");

// XXX disabled bug 827449
//assertEqArray([...wrap([1])], [1]);
//assertEqArray([1,, ...wrap([2, 3, 4]), 5, ...wrap([6])], [1,, 2, 3, 4, 5, 6]);

;__ce.end(undefined);
