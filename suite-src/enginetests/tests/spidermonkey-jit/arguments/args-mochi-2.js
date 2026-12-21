/*---
description: jit arguments/args-mochi-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'true,';

var isNotEmpty = function (args, i) {
  var o = args[i];
  if (!(o && o.length)) {
    return false;
  }
  return true;
};

var f = function(obj) {
  for (var i = 0; i < arguments.length; i++) {
    if (!isNotEmpty(arguments, i))
      return false;
  }
  return true;
}

appendToActual(f([1], [1], [1], "asdf", [1]));


assertEq(actual, expected)

;__ce.end(undefined);
