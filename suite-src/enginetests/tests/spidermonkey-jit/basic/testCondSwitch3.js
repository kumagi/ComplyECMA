/*---
description: jit basic/testCondSwitch3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

var C1 = 1;

function f(x) {
    var s = "";

    switch(x) {
    case 0:
        s += "0";
    case C1:
        s += "1";
    }
    return s;
}

assertEq(f(0), "01");
assertEq(f(1), "1");
assertEq(f(2), "");

assertEq(f(true), "");
assertEq(f(Math), "");


;__ce.end(undefined);
