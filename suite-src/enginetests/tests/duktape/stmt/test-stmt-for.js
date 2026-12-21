/*---
description: duk stmt/test-stmt-for.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  For statement (E5 Section 12.6.3).
 */

/*===
basic
part A
part B
body, i: 0 count_a: 1 count_b: 1 count_c: 0
part C
part B
body, i: 1 count_a: 1 count_b: 2 count_c: 1
part C
part B
body, i: 2 count_a: 1 count_b: 3 count_c: 2
part C
part B
body, i: 3 count_a: 1 count_b: 4 count_c: 3
part C
part B
body, i: 4 count_a: 1 count_b: 5 count_c: 4
part C
part B
body, i: 5 count_a: 1 count_b: 6 count_c: 5
part C
part B
body, i: 6 count_a: 1 count_b: 7 count_c: 6
part C
part B
body, i: 7 count_a: 1 count_b: 8 count_c: 7
part C
part B
body, i: 8 count_a: 1 count_b: 9 count_c: 8
part C
part B
body, i: 9 count_a: 1 count_b: 10 count_c: 9
part C
part B
===*/

function basicTest() {
    var i;
    var count_a = 0, count_b = 0, count_c = 0;

    for (print('part A'), count_a++, i = 0;
         print('part B'), count_b++, i < 10;
         print('part C'), count_c++, i++) {
        print('body, i:', i, 'count_a:', count_a, 'count_b:', count_b, 'count_c:', count_c);
    }
}

print('basic');
basicTest();

/*===
break and continue
part A
part B
body, i: 0 count_a: 1 count_b: 1 count_c: 0
end body
part C
part B
body, i: 1 count_a: 1 count_b: 2 count_c: 1
end body
part C
part B
body, i: 2 count_a: 1 count_b: 3 count_c: 2
end body
part C
part B
body, i: 3 count_a: 1 count_b: 4 count_c: 3
end body
part C
part B
body, i: 4 count_a: 1 count_b: 5 count_c: 4
continue at 4 and 6
part C
part B
body, i: 5 count_a: 1 count_b: 6 count_c: 5
end body
part C
part B
body, i: 6 count_a: 1 count_b: 7 count_c: 6
continue at 4 and 6
part C
part B
body, i: 7 count_a: 1 count_b: 8 count_c: 7
end body
part C
part B
body, i: 8 count_a: 1 count_b: 9 count_c: 8
break at 8
===*/

/* Break and continue */

function breakContinueTest() {
    var i;
    var count_a = 0, count_b = 0, count_c = 0;

    for (print('part A'), count_a++, i = 0;
         print('part B'), count_b++, i < 10;
         print('part C'), count_c++, i++) {
        print('body, i:', i, 'count_a:', count_a, 'count_b:', count_b, 'count_c:', count_c);
        if (i == 4 || i == 6) {
            print('continue at 4 and 6');
            continue;
        }
        if (i == 8) {
            print('break at 8');
            break;
        }
        print('end body');
    }
}

print('break and continue');
breakContinueTest();

/*===
syntax errors
SyntaxError
OK
===*/

/* Some specific SyntaxError tests. */

print('syntax errors');

try {
    /* SyntaxError, because the first part of the three-part for
     * must not contain a top level 'in'.
     */
    eval("x={}; for ('foo' in x; false; false) {};");
    print("never here");
} catch (e) {
    print(e.name);
}

try {
    /* No SyntaxError because an 'in' may appear inside parenthesis */
    eval("x={}; for (('foo' in x); false; false) {};");
    print("OK");
} catch (e) {
    print(e.name);
}


;__ce.end("basic\npart A\npart B\nbody, i: 0 count_a: 1 count_b: 1 count_c: 0\npart C\npart B\nbody, i: 1 count_a: 1 count_b: 2 count_c: 1\npart C\npart B\nbody, i: 2 count_a: 1 count_b: 3 count_c: 2\npart C\npart B\nbody, i: 3 count_a: 1 count_b: 4 count_c: 3\npart C\npart B\nbody, i: 4 count_a: 1 count_b: 5 count_c: 4\npart C\npart B\nbody, i: 5 count_a: 1 count_b: 6 count_c: 5\npart C\npart B\nbody, i: 6 count_a: 1 count_b: 7 count_c: 6\npart C\npart B\nbody, i: 7 count_a: 1 count_b: 8 count_c: 7\npart C\npart B\nbody, i: 8 count_a: 1 count_b: 9 count_c: 8\npart C\npart B\nbody, i: 9 count_a: 1 count_b: 10 count_c: 9\npart C\npart B\nbreak and continue\npart A\npart B\nbody, i: 0 count_a: 1 count_b: 1 count_c: 0\nend body\npart C\npart B\nbody, i: 1 count_a: 1 count_b: 2 count_c: 1\nend body\npart C\npart B\nbody, i: 2 count_a: 1 count_b: 3 count_c: 2\nend body\npart C\npart B\nbody, i: 3 count_a: 1 count_b: 4 count_c: 3\nend body\npart C\npart B\nbody, i: 4 count_a: 1 count_b: 5 count_c: 4\ncontinue at 4 and 6\npart C\npart B\nbody, i: 5 count_a: 1 count_b: 6 count_c: 5\nend body\npart C\npart B\nbody, i: 6 count_a: 1 count_b: 7 count_c: 6\ncontinue at 4 and 6\npart C\npart B\nbody, i: 7 count_a: 1 count_b: 8 count_c: 7\nend body\npart C\npart B\nbody, i: 8 count_a: 1 count_b: 9 count_c: 8\nbreak at 8\nsyntax errors\nSyntaxError\nOK\n");
