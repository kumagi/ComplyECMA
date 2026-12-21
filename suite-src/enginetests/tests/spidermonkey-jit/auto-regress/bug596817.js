/*---
description: jit auto-regress/bug596817.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-a409054e1395-linux
// Flags: -m
//
load(libdir + 'asserts.js');
// value is not iterable
(function() {
  for (var [x]  in [[] < []])
  {
    // Just a useless expression.
    [];
  }
})();

;__ce.end(undefined);
