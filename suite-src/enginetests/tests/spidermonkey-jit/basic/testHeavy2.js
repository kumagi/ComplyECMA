/*---
description: jit basic/testHeavy2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function heavyFn1(i) { 
    if (i == 3) {
	var x = 3;
        return [0, i].map(function (i) { return i + x; });
    }
    return [];
}

function heavyFn2(i) {
    if (i < 1000)
        return heavyFn1(i);
    return function () { return i; };
}

function testHeavy2() {
    for (var i = 0; i <= 3; i++)
        heavyFn2(i);
}

testHeavy2();

;__ce.end(undefined);
