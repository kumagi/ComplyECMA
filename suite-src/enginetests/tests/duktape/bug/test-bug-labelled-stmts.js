/*---
description: duk bug/test-bug-labelled-stmts.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Bug testcases for a few labelled statement cases.
 */

/*===
if 1
if 3
block 1
block 3
with 1
with 3
===*/

function testIf() {
    test:
    if (1) {
        print('if 1');
        break test;
        print('if 2');
    }
    print('if 3');
}

function testBlock() {
    test:
    {
        print('block 1');
        break test;
        print('block 2');
    }
    print('block 3');
}

function testWith() {

    test:
    with ({}) {
        print('with 1');
        break test;
        print('with 2');
    }
    print('with 3');
}

testIf();
testBlock();
testWith();


;__ce.end("if 1\nif 3\nblock 1\nblock 3\nwith 1\nwith 3\n");
