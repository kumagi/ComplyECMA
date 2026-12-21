/*---
description: jit basic/delete-integer-nonid.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var JSID_INT_MIN = -(1 << 30);
var JSID_INT_MAX = (1 << 30) - 1;

var o = {};


for (var i = 0; i < 10; i++)
  delete o[JSID_INT_MIN - 1];

for (var i = 0; i < 10; i++)
  delete o[JSID_INT_MIN];

for (var i = 0; i < 10; i++)
  delete o[JSID_INT_MIN + 1];


for (var i = 0; i < 10; i++)
  delete o[JSID_INT_MAX - 1];

for (var i = 0; i < 10; i++)
  delete o[JSID_INT_MAX];

for (var i = 0; i < 10; i++)
  delete o[JSID_INT_MAX + 1];

;__ce.end(undefined);
