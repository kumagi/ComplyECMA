/*---
description: jit arguments/args8.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '[object Arguments],[object Arguments],[object Arguments],[object Arguments],[object Arguments],';

function h() {
  return arguments;
}

for (var i = 0; i < 5; ++i) {
  var p = h(i, i*2);
  appendToActual(p);
}


assertEq(actual, expected)

;__ce.end(undefined);
