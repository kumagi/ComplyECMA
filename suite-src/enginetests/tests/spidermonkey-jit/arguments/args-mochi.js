/*---
description: jit arguments/args-mochi.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'true,';

var isNotEmpty = function (obj) {
  for (var i = 0; i < arguments.length; i++) {
    var o = arguments[i];
    if (!(o && o.length)) {
      return false;
    }
  }
  return true;
};

appendToActual(isNotEmpty([1], [1], [1], "asdf", [1]));


assertEq(actual, expected)

;__ce.end(undefined);
