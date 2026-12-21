/*---
description: jit basic/testTableSwitch2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testTableSwitch2() {
    var arr = [2, 2, 2, 2, 2, 5, 2, 2, 5, 5, 5, 5, 5, 5, 5, 5];
    var s = '';
    for (var i = 0; i < arr.length; i++) {
        switch (arr[i]) {
        case 0: case 1: case 3: case 4:
            throw "FAIL";
        case 2:
            s += '2';
            break;
        case 5:
            s += '5';
        }
    }
    assertEq(s, arr.join(""));
}

testTableSwitch2();

;__ce.end(undefined);
