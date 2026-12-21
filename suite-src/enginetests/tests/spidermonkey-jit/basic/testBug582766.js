/*---
description: jit basic/testBug582766.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
expected = 4;

var fourth = { nextSibling: null };
var third  = { nextSibling: fourth };
var second = { nextSibling: third };
var first  = { nextSibling: second };

function f() {
  let loopcount = 0;
  for (let node = first; node; node = node.nextSibling) {
    loopcount++;
  }
  return loopcount;
}

actual = f();

assertEq(actual, expected);

;__ce.end(undefined);
