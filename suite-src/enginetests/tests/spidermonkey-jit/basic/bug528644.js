/*---
description: jit basic/bug528644.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't crash

function g(foo) {
  for (a in foo) {
  }
}

var makegen = eval("\n\
  (function(b) {\n\
      var h = \n\
        eval(\"new function() { yield print(b) }\" ); \n\
    return h\n\
  })\n\
");

g(makegen());

;__ce.end(undefined);
