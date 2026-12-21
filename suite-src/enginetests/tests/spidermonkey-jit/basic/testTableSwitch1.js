/*---
description: jit basic/testTableSwitch1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testTableSwitch1() {
    var x = 'miss';
    var i, j = 0;
    for (i = 0; i < 19; i++) {
        switch (x) {
          case 1: case 2: case 3: case 4: case 5: throw "FAIL";
          default: j++;
        }
    }
    assertEq(i, j);
}

testTableSwitch1();

;__ce.end(undefined);
