/*---
description: jit basic/testInnerMissingArgs.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function innerTestInnerMissingArgs(a,b,c,d)
{
        if (a) {
        } else {
        }
}

function doTestInnerMissingArgs(k)
{
    for (i = 0; i < 10; i++) {
        innerTestInnerMissingArgs(k);
    }
}

function testInnerMissingArgs()
{
    doTestInnerMissingArgs(1);
    doTestInnerMissingArgs(0);
}

testInnerMissingArgs();

;__ce.end(undefined);
