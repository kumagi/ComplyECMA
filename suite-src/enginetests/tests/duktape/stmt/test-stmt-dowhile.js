/*---
description: duk stmt/test-stmt-dowhile.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Do-while statement (E5 Section 12.6.1).
 */

/*===
basic
body, i: 10 count: 0
while
body, i: 9 count: 1
while
body, i: 8 count: 2
while
body, i: 7 count: 3
while
body, i: 6 count: 4
while
body, i: 5 count: 5
while
body, i: 4 count: 6
while
body, i: 3 count: 7
while
body, i: 2 count: 8
while
body, i: 1 count: 9
while
body, i: 0 count: 10
while
final i: -1
===*/

/* Basic loop test with printing and side effect in control flow predicate. */

function basicTest() {
    var count = 0;
    var i = 10;

    do {
        print('body, i:', i, 'count:', count);
    } while(print('while'), count++, i-- > 0);

    print('final i:', i);
}

print('basic');
basicTest();

/*===
break
body, i: 10 count: 0
before while
while
body, i: 9 count: 1
before while
while
body, i: 8 count: 2
before while
while
body, i: 7 count: 3
before while
while
body, i: 6 count: 4
before while
while
body, i: 5 count: 5
before while
while
body, i: 4 count: 6
break when i=4
final i: 4
===*/

function breakTest() {
    var count = 0;
    var i = 10;

    do {
        print('body, i:', i, 'count:', count);
        if (i == 4) {
            print('break when i=4');
            break;
        }
        print('before while');
    } while(print('while'), count++, i-- > 0);

    print('final i:', i);
}

print('break');
breakTest();

/*===
continue
body, i: 10 count: 0
before while
while
body, i: 9 count: 1
before while
while
body, i: 8 count: 2
before while
while
body, i: 7 count: 3
before while
while
body, i: 6 count: 4
before while
while
body, i: 5 count: 5
before while
while
body, i: 4 count: 6
continue when i=4
while
body, i: 3 count: 7
before while
while
body, i: 2 count: 8
before while
while
body, i: 1 count: 9
before while
while
body, i: 0 count: 10
before while
while
final i: -1
===*/

function continueTest() {
    var count = 0;
    var i = 10;

    do {
        print('body, i:', i, 'count:', count);
        if (i == 4) {
            print('continue when i=4');
            continue;
        }
        print('before while');
    } while(print('while'), count++, i-- > 0);

    print('final i:', i);
}

print('continue');
continueTest();


;__ce.end("basic\nbody, i: 10 count: 0\nwhile\nbody, i: 9 count: 1\nwhile\nbody, i: 8 count: 2\nwhile\nbody, i: 7 count: 3\nwhile\nbody, i: 6 count: 4\nwhile\nbody, i: 5 count: 5\nwhile\nbody, i: 4 count: 6\nwhile\nbody, i: 3 count: 7\nwhile\nbody, i: 2 count: 8\nwhile\nbody, i: 1 count: 9\nwhile\nbody, i: 0 count: 10\nwhile\nfinal i: -1\nbreak\nbody, i: 10 count: 0\nbefore while\nwhile\nbody, i: 9 count: 1\nbefore while\nwhile\nbody, i: 8 count: 2\nbefore while\nwhile\nbody, i: 7 count: 3\nbefore while\nwhile\nbody, i: 6 count: 4\nbefore while\nwhile\nbody, i: 5 count: 5\nbefore while\nwhile\nbody, i: 4 count: 6\nbreak when i=4\nfinal i: 4\ncontinue\nbody, i: 10 count: 0\nbefore while\nwhile\nbody, i: 9 count: 1\nbefore while\nwhile\nbody, i: 8 count: 2\nbefore while\nwhile\nbody, i: 7 count: 3\nbefore while\nwhile\nbody, i: 6 count: 4\nbefore while\nwhile\nbody, i: 5 count: 5\nbefore while\nwhile\nbody, i: 4 count: 6\ncontinue when i=4\nwhile\nbody, i: 3 count: 7\nbefore while\nwhile\nbody, i: 2 count: 8\nbefore while\nwhile\nbody, i: 1 count: 9\nbefore while\nwhile\nbody, i: 0 count: 10\nbefore while\nwhile\nfinal i: -1\n");
