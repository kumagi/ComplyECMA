/*---
description: jit arguments/bug503772.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(a) {
  // Create arguments on trace
  var z = arguments;
  // Make f need a call object
  if (false) {
    var p = function() { ++a; }
  }
}

function g() {
  for (var i = 0; i < 5; ++i) {
    f(2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12);
  }
}

g();

;__ce.end(undefined);
