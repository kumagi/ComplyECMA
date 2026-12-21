/*---
description: jit collections/Set-surfaces-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Set methods work when arguments are omitted.

var s = new Set;
assertEq(s.has(), false);
assertEq(s.delete(), false);
assertEq(s.has(), false);
assertEq(s.add(), s);
assertEq(s.has(), true);
assertEq(s.delete(), true);
assertEq(s.has(), false);

;__ce.end(undefined);
