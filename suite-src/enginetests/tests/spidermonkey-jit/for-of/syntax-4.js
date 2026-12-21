/*---
description: jit for-of/syntax-4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// The right-hand-side of a for-of is an assignment expression.

load(libdir + 'asserts.js');

function assertSyntaxError(str) {
  assertThrowsInstanceOf(function () { return Function(str); }, SyntaxError);
}

assertSyntaxError("for (var x     of 1, 2) {}");
assertSyntaxError("for (var [x]   of 1, 2) {}");
assertSyntaxError("for (var {x}   of 1, 2) {}");

assertSyntaxError("for (let x     of 1, 2) {}");
assertSyntaxError("for (let [x]   of 1, 2) {}");
assertSyntaxError("for (let {x}   of 1, 2) {}");

assertSyntaxError("for (const x   of 1, 2) {}");
assertSyntaxError("for (const [x] of 1, 2) {}");
assertSyntaxError("for (const {x} of 1, 2) {}");

;__ce.end(undefined);
