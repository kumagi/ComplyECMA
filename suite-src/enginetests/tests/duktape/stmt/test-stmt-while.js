/*---
description: duk stmt/test-stmt-while.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  While statement (E5 Section 12.10).
 */

/*===
basic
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

function basicTest() {
    var count = 0;
    var i = 10;

    while (print('while'), count++, i-- > 0) {
        print('body, i:', i, 'count:', count);
    }
    print('final i:', i);
}

print('basic');
basicTest();

/*===
break and continue
while
body, i: 9 count: 1
end body
while
body, i: 8 count: 2
continue at 6 and 8
while
body, i: 7 count: 3
end body
while
body, i: 6 count: 4
continue at 6 and 8
while
body, i: 5 count: 5
end body
while
body, i: 4 count: 6
break at 4
final i: 4
===*/

function breakContinueTest() {
    var count = 0;
    var i = 10;

    while (print('while'), count++, i-- > 0) {
        print('body, i:', i, 'count:', count);
        if (i == 8 || i == 6) {
            print('continue at 6 and 8');
            continue;
        }
        if (i == 4) {
            print('break at 4');
            break;
        }
        print('end body');
    }
    print('final i:', i);
}


print('break and continue');
breakContinueTest();

/*===
misc
4
3
2
1
0
final -1
final -1
4
3
2
1
0
final -1
4
3
2
1
final 1
in while
4
in while
3
in while
2
in while
1
in while
0
in while
final -1
===*/

function whileTest() {
    var i;

    i = 5;
    while (i--) {
        print(i);
    }
    print('final', i);

    i = 0;
    while (i--) {
        print(i);
    }
    print('final', i);

    i = 5;
    while (i--) {
        print(i);
        continue;
    }
    print('final', i);

    i = 5;
    while (i--) {
        print(i);
        if (i >= 4) { continue; }
        if (i == 1) { break; }
    }
    print('final', i);

    i = 5;
    while (print('in while'), i--) {
        print(i);
    }
    print('final', i);
}

print('misc');
whileTest();


;__ce.end("basic\nwhile\nbody, i: 9 count: 1\nwhile\nbody, i: 8 count: 2\nwhile\nbody, i: 7 count: 3\nwhile\nbody, i: 6 count: 4\nwhile\nbody, i: 5 count: 5\nwhile\nbody, i: 4 count: 6\nwhile\nbody, i: 3 count: 7\nwhile\nbody, i: 2 count: 8\nwhile\nbody, i: 1 count: 9\nwhile\nbody, i: 0 count: 10\nwhile\nfinal i: -1\nbreak and continue\nwhile\nbody, i: 9 count: 1\nend body\nwhile\nbody, i: 8 count: 2\ncontinue at 6 and 8\nwhile\nbody, i: 7 count: 3\nend body\nwhile\nbody, i: 6 count: 4\ncontinue at 6 and 8\nwhile\nbody, i: 5 count: 5\nend body\nwhile\nbody, i: 4 count: 6\nbreak at 4\nfinal i: 4\nmisc\n4\n3\n2\n1\n0\nfinal -1\nfinal -1\n4\n3\n2\n1\n0\nfinal -1\n4\n3\n2\n1\nfinal 1\nin while\n4\nin while\n3\nin while\n2\nin while\n1\nin while\n0\nin while\nfinal -1\n");
