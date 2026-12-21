/*---
description: jit arguments/args10.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'function h(x, y) { return arguments; },2,4,8,';

function h(x, y) { return arguments; }

var p;
for (var i = 0; i < 5; ++i) {
  p = h(i, i*2);
}
appendToActual(p.callee);
appendToActual(p.length);
appendToActual(p[0]);
appendToActual(p[1]);


assertEq(actual, expected)

;__ce.end(undefined);
