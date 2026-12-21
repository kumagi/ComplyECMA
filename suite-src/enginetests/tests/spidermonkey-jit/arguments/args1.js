/*---
description: jit arguments/args1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'a,';

function f() {
  arguments;
}

for (var i = 0; i < 1000; ++i) {
  f(1, 2);
}

appendToActual('a')


assertEq(actual, expected)

;__ce.end(undefined);
