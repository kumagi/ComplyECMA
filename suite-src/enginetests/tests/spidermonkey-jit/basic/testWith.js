/*---
description: jit basic/testWith.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

// basic 'with' functionality

var o = {foo: true};
with(o) {
    foo = 10;
}
assertEq(o.foo, 10);

;__ce.end(undefined);
