/*---
description: jit collections/Array-of-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// Array.of does not leave holes

load(libdir + "asserts.js");

assertDeepEq(Array.of(undefined), [undefined]);
assertDeepEq(Array.of(undefined, undefined), [undefined, undefined]);
assertDeepEq(Array.of.apply(this, [,,undefined]), [undefined, undefined, undefined]);
assertDeepEq(Array.of.apply(this, Array(4)), [undefined, undefined, undefined, undefined]);

;__ce.end(undefined);
