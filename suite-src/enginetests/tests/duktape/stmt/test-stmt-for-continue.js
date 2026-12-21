/*---
description: duk stmt/test-stmt-for-continue.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  For-loop + continue had a few control flow bugs in the past.  The compiler
 *  handles an empty C part (for (A;B;C)) differently from a non-empty one, and
 *  there was a bug in the empty case with continue statements.  This testcase
 *  exercises for+continue control paths.
 */

/*===
check
body 0
update
check
body 1
update
check
body 2
update
check
body 3
update
check
body 4
update
check
body 5
update
check
body 6
update
check
body 7
update
check
body 8
update
check
body 9
update
check
10
check
body 0
check
body 1
check
body 2
check
body 3
check
body 4
check
body 5
check
body 6
check
body 7
check
body 8
check
body 9
check
10
check
body 0
update
check
body 1
update
check
body 2
update
check
body 3
update
check
body 4
update
check
body 5
update
check
body 6
update
check
body 7
update
check
body 8
update
check
body 9
update
check
10
check
body 0
check
body 1
check
body 2
check
body 3
check
body 4
check
body 5
check
body 6
check
body 7
check
body 8
check
body 9
check
10
body 0
body 1
body 2
body 3
body 4
body 0
body 1
body 2
body 3
body 4
===*/

function forContinueTest1a() {
    for (var i = 0; print('check'), i < 10; print('update')) {
        print('body', i);
        i++;
        continue;
        i += 100;
    }
    print(i);
}

function forContinueTest1b() {
    for (var i = 0; print('check'), i < 10;) {
        print('body', i);
        i++;
        continue;
        i += 100;
    }
    print(i);
}


function forContinueTest2a() {
    var i;
    for (i = 0; print('check'), i < 10; print('update')) {
        print('body', i);
        i++;
        continue;
        i += 100;
    }
    print(i);
}

function forContinueTest2b() {
    var i;
    for (i = 0; print('check'), i < 10;) {
        print('body', i);
        i++;
        continue;
        i += 100;
    }
    print(i);
}


function forContinueTest3() {
    for (var i in [1,2,3,4,5]) {
        print('body', i);
        continue;
    }
}

function forContinueTest4() {
    var i;
    for (i in [1,2,3,4,5]) {
        print('body', i);
        continue;
    }
}


forContinueTest1a();
forContinueTest1b();
forContinueTest2a();
forContinueTest2b();
forContinueTest3();
forContinueTest4();


;__ce.end("check\nbody 0\nupdate\ncheck\nbody 1\nupdate\ncheck\nbody 2\nupdate\ncheck\nbody 3\nupdate\ncheck\nbody 4\nupdate\ncheck\nbody 5\nupdate\ncheck\nbody 6\nupdate\ncheck\nbody 7\nupdate\ncheck\nbody 8\nupdate\ncheck\nbody 9\nupdate\ncheck\n10\ncheck\nbody 0\ncheck\nbody 1\ncheck\nbody 2\ncheck\nbody 3\ncheck\nbody 4\ncheck\nbody 5\ncheck\nbody 6\ncheck\nbody 7\ncheck\nbody 8\ncheck\nbody 9\ncheck\n10\ncheck\nbody 0\nupdate\ncheck\nbody 1\nupdate\ncheck\nbody 2\nupdate\ncheck\nbody 3\nupdate\ncheck\nbody 4\nupdate\ncheck\nbody 5\nupdate\ncheck\nbody 6\nupdate\ncheck\nbody 7\nupdate\ncheck\nbody 8\nupdate\ncheck\nbody 9\nupdate\ncheck\n10\ncheck\nbody 0\ncheck\nbody 1\ncheck\nbody 2\ncheck\nbody 3\ncheck\nbody 4\ncheck\nbody 5\ncheck\nbody 6\ncheck\nbody 7\ncheck\nbody 8\ncheck\nbody 9\ncheck\n10\nbody 0\nbody 1\nbody 2\nbody 3\nbody 4\nbody 0\nbody 1\nbody 2\nbody 3\nbody 4\n");
