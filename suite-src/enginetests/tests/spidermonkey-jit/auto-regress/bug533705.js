/*---
description: jit auto-regress/bug533705.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-61b1c094b729-linux
// Flags: -j
//
function mk() {
  return (function () {});
}

function f() {
  var j = 55;

  var f = function () {
    return j;
  }

  var g = function() {
  }

  var a = [ mk(), f, g, mk(), mk() ];

  for (var i = 0; i < 5; ++i) {
    a[i].p = 99;
  }
}

f();

;__ce.end(undefined);
