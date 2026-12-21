/*---
description: jit arguments/args-range-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = "undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,1,1,1,1,1,2,2,2,2,2,3,3,3,3,3,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,"; 

var index;

function h() {
  for (var i = 0; i < 5; ++i) {
    var a = arguments;
    appendToActual(a[index]);
  }
}

index = 0;
h();
index = -1;
h();
index = 1;
h();

index = -9999999;
h(1, 2, 3);
index = -1;
h(1, 2, 3);
index = 0;
h(1, 2, 3);
index = 1;
h(1, 2, 3);
index = 2;
h(1, 2, 3);
index = 3;
h(1, 2, 3);
index = 4;
h(1, 2, 3);
index = 9999999;
h(1, 2, 3);

assertEq(actual, expected)

;__ce.end(undefined);
