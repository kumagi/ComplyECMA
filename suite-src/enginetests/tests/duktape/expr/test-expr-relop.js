/*---
description: duk expr/test-expr-relop.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Relational operators (E5 Section 11.8).
 */

/*===
0 0 false false true true
0 1 true false true false
0 2 true false true false
0 3 true false true false
0 4 true false true false
0 5 true false true false
0 6 true false true false
0 7 true false true false
0 8 false false false false
0 9 true false true false
0 10 false false false false
0 11 false false false false
0 12 false false false false
0 13 false false false false
1 0 false true false true
1 1 false false true true
1 2 true false true false
1 3 true false true false
1 4 true false true false
1 5 true false true false
1 6 true false true false
1 7 true false true false
1 8 false false false false
1 9 true false true false
1 10 false false false false
1 11 false false false false
1 12 false false false false
1 13 false false false false
2 0 false true false true
2 1 false true false true
2 2 false false true true
2 3 true false true false
2 4 true false true false
2 5 true false true false
2 6 true false true false
2 7 true false true false
2 8 false false false false
2 9 true false true false
2 10 false false false false
2 11 false false false false
2 12 false false false false
2 13 false false false false
3 0 false true false true
3 1 false true false true
3 2 false true false true
3 3 false false true true
3 4 false false true true
3 5 true false true false
3 6 true false true false
3 7 true false true false
3 8 false false false false
3 9 false false true true
3 10 false false false false
3 11 false false false false
3 12 false false false false
3 13 false false false false
4 0 false true false true
4 1 false true false true
4 2 false true false true
4 3 false false true true
4 4 false false true true
4 5 true false true false
4 6 true false true false
4 7 true false true false
4 8 false false false false
4 9 false false true true
4 10 false false false false
4 11 false false false false
4 12 false false false false
4 13 false false false false
5 0 false true false true
5 1 false true false true
5 2 false true false true
5 3 false true false true
5 4 false true false true
5 5 false false true true
5 6 true false true false
5 7 true false true false
5 8 false false false false
5 9 false true false true
5 10 false false false false
5 11 false false false false
5 12 false false false false
5 13 false false false false
6 0 false true false true
6 1 false true false true
6 2 false true false true
6 3 false true false true
6 4 false true false true
6 5 false true false true
6 6 false false true true
6 7 true false true false
6 8 false false false false
6 9 false true false true
6 10 false false false false
6 11 false false false false
6 12 false false false false
6 13 false false false false
7 0 false true false true
7 1 false true false true
7 2 false true false true
7 3 false true false true
7 4 false true false true
7 5 false true false true
7 6 false true false true
7 7 false false true true
7 8 false false false false
7 9 false true false true
7 10 false false false false
7 11 false false false false
7 12 false false false false
7 13 false false false false
8 0 false false false false
8 1 false false false false
8 2 false false false false
8 3 false false false false
8 4 false false false false
8 5 false false false false
8 6 false false false false
8 7 false false false false
8 8 false false false false
8 9 false false false false
8 10 false false false false
8 11 false false false false
8 12 false false false false
8 13 false false false false
9 0 false true false true
9 1 false true false true
9 2 false true false true
9 3 false false true true
9 4 false false true true
9 5 true false true false
9 6 true false true false
9 7 true false true false
9 8 false false false false
9 9 false false true true
9 10 true false true false
9 11 true false true false
9 12 true false true false
9 13 true false true false
10 0 false false false false
10 1 false false false false
10 2 false false false false
10 3 false false false false
10 4 false false false false
10 5 false false false false
10 6 false false false false
10 7 false false false false
10 8 false false false false
10 9 false true false true
10 10 false false true true
10 11 true false true false
10 12 true false true false
10 13 true false true false
11 0 false false false false
11 1 false false false false
11 2 false false false false
11 3 false false false false
11 4 false false false false
11 5 false false false false
11 6 false false false false
11 7 false false false false
11 8 false false false false
11 9 false true false true
11 10 false true false true
11 11 false false true true
11 12 true false true false
11 13 true false true false
12 0 false false false false
12 1 false false false false
12 2 false false false false
12 3 false false false false
12 4 false false false false
12 5 false false false false
12 6 false false false false
12 7 false false false false
12 8 false false false false
12 9 false true false true
12 10 false true false true
12 11 false true false true
12 12 false false true true
12 13 true false true false
13 0 false false false false
13 1 false false false false
13 2 false false false false
13 3 false false false false
13 4 false false false false
13 5 false false false false
13 6 false false false false
13 7 false false false false
13 8 false false false false
13 9 false true false true
13 10 false true false true
13 11 false true false true
13 12 false true false true
13 13 false false true true
0 0 TypeError TypeError
0 1 TypeError TypeError
0 2 TypeError TypeError
0 3 TypeError false
0 4 false false
0 5 false false
0 6 false false
0 7 TypeError false
1 0 TypeError TypeError
1 1 TypeError TypeError
1 2 TypeError TypeError
1 3 TypeError false
1 4 false false
1 5 false false
1 6 false false
1 7 TypeError false
2 0 TypeError TypeError
2 1 TypeError TypeError
2 2 TypeError TypeError
2 3 TypeError false
2 4 false false
2 5 false false
2 6 false false
2 7 TypeError true
3 0 TypeError TypeError
3 1 TypeError TypeError
3 2 TypeError TypeError
3 3 TypeError false
3 4 true false
3 5 false false
3 6 false false
3 7 TypeError false
4 0 TypeError TypeError
4 1 TypeError TypeError
4 2 TypeError TypeError
4 3 TypeError false
4 4 false false
4 5 false false
4 6 false false
4 7 TypeError false
5 0 TypeError TypeError
5 1 TypeError TypeError
5 2 TypeError TypeError
5 3 TypeError false
5 4 false false
5 5 false false
5 6 false false
5 7 TypeError false
6 0 TypeError TypeError
6 1 TypeError TypeError
6 2 TypeError TypeError
6 3 TypeError false
6 4 false false
6 5 false false
6 6 false false
6 7 TypeError false
7 0 TypeError TypeError
7 1 TypeError TypeError
7 2 TypeError TypeError
7 3 TypeError false
7 4 false false
7 5 false false
7 6 false false
7 7 TypeError false
===*/

/* Number and string comparisons using greater/less than (or equal). */

var testValues = [
    -1/0, -1e9, -1, -0, +0, +1, 1e9, 1/0, 0/0,

    '', 'foo', 'foo\0', 'foo\u1234', 'foo\u4321',
];

testValues.forEach(function (v1, i1) {
    testValues.forEach(function (v2, i2) {
        print(i1, i2, v1 < v2, v1 > v2, v1 <= v2, v1 >= v2);
    });
});

/* Instanceof and in.  Some test value combinations are not all that
 * meaningful, but brute forcing the combinations is still OK.
 */

var testValues = [
    1e9, '', 'foo',
    new Error('my error'),
    Error, Number, String,
    { foo: 123 }
];

testValues.forEach(function (v1, i1) {
    testValues.forEach(function (v2, i2) {
        var res1, res2;
        try { res1 = v1 instanceof v2; } catch (e) { res1 = String(e.name); }
        try { res2 = v1 in v2; } catch (e) { res2 = String(e.name); }
        print(i1, i2, res1, res2);
    });
});


;__ce.end("0 0 false false true true\n0 1 true false true false\n0 2 true false true false\n0 3 true false true false\n0 4 true false true false\n0 5 true false true false\n0 6 true false true false\n0 7 true false true false\n0 8 false false false false\n0 9 true false true false\n0 10 false false false false\n0 11 false false false false\n0 12 false false false false\n0 13 false false false false\n1 0 false true false true\n1 1 false false true true\n1 2 true false true false\n1 3 true false true false\n1 4 true false true false\n1 5 true false true false\n1 6 true false true false\n1 7 true false true false\n1 8 false false false false\n1 9 true false true false\n1 10 false false false false\n1 11 false false false false\n1 12 false false false false\n1 13 false false false false\n2 0 false true false true\n2 1 false true false true\n2 2 false false true true\n2 3 true false true false\n2 4 true false true false\n2 5 true false true false\n2 6 true false true false\n2 7 true false true false\n2 8 false false false false\n2 9 true false true false\n2 10 false false false false\n2 11 false false false false\n2 12 false false false false\n2 13 false false false false\n3 0 false true false true\n3 1 false true false true\n3 2 false true false true\n3 3 false false true true\n3 4 false false true true\n3 5 true false true false\n3 6 true false true false\n3 7 true false true false\n3 8 false false false false\n3 9 false false true true\n3 10 false false false false\n3 11 false false false false\n3 12 false false false false\n3 13 false false false false\n4 0 false true false true\n4 1 false true false true\n4 2 false true false true\n4 3 false false true true\n4 4 false false true true\n4 5 true false true false\n4 6 true false true false\n4 7 true false true false\n4 8 false false false false\n4 9 false false true true\n4 10 false false false false\n4 11 false false false false\n4 12 false false false false\n4 13 false false false false\n5 0 false true false true\n5 1 false true false true\n5 2 false true false true\n5 3 false true false true\n5 4 false true false true\n5 5 false false true true\n5 6 true false true false\n5 7 true false true false\n5 8 false false false false\n5 9 false true false true\n5 10 false false false false\n5 11 false false false false\n5 12 false false false false\n5 13 false false false false\n6 0 false true false true\n6 1 false true false true\n6 2 false true false true\n6 3 false true false true\n6 4 false true false true\n6 5 false true false true\n6 6 false false true true\n6 7 true false true false\n6 8 false false false false\n6 9 false true false true\n6 10 false false false false\n6 11 false false false false\n6 12 false false false false\n6 13 false false false false\n7 0 false true false true\n7 1 false true false true\n7 2 false true false true\n7 3 false true false true\n7 4 false true false true\n7 5 false true false true\n7 6 false true false true\n7 7 false false true true\n7 8 false false false false\n7 9 false true false true\n7 10 false false false false\n7 11 false false false false\n7 12 false false false false\n7 13 false false false false\n8 0 false false false false\n8 1 false false false false\n8 2 false false false false\n8 3 false false false false\n8 4 false false false false\n8 5 false false false false\n8 6 false false false false\n8 7 false false false false\n8 8 false false false false\n8 9 false false false false\n8 10 false false false false\n8 11 false false false false\n8 12 false false false false\n8 13 false false false false\n9 0 false true false true\n9 1 false true false true\n9 2 false true false true\n9 3 false false true true\n9 4 false false true true\n9 5 true false true false\n9 6 true false true false\n9 7 true false true false\n9 8 false false false false\n9 9 false false true true\n9 10 true false true false\n9 11 true false true false\n9 12 true false true false\n9 13 true false true false\n10 0 false false false false\n10 1 false false false false\n10 2 false false false false\n10 3 false false false false\n10 4 false false false false\n10 5 false false false false\n10 6 false false false false\n10 7 false false false false\n10 8 false false false false\n10 9 false true false true\n10 10 false false true true\n10 11 true false true false\n10 12 true false true false\n10 13 true false true false\n11 0 false false false false\n11 1 false false false false\n11 2 false false false false\n11 3 false false false false\n11 4 false false false false\n11 5 false false false false\n11 6 false false false false\n11 7 false false false false\n11 8 false false false false\n11 9 false true false true\n11 10 false true false true\n11 11 false false true true\n11 12 true false true false\n11 13 true false true false\n12 0 false false false false\n12 1 false false false false\n12 2 false false false false\n12 3 false false false false\n12 4 false false false false\n12 5 false false false false\n12 6 false false false false\n12 7 false false false false\n12 8 false false false false\n12 9 false true false true\n12 10 false true false true\n12 11 false true false true\n12 12 false false true true\n12 13 true false true false\n13 0 false false false false\n13 1 false false false false\n13 2 false false false false\n13 3 false false false false\n13 4 false false false false\n13 5 false false false false\n13 6 false false false false\n13 7 false false false false\n13 8 false false false false\n13 9 false true false true\n13 10 false true false true\n13 11 false true false true\n13 12 false true false true\n13 13 false false true true\n0 0 TypeError TypeError\n0 1 TypeError TypeError\n0 2 TypeError TypeError\n0 3 TypeError false\n0 4 false false\n0 5 false false\n0 6 false false\n0 7 TypeError false\n1 0 TypeError TypeError\n1 1 TypeError TypeError\n1 2 TypeError TypeError\n1 3 TypeError false\n1 4 false false\n1 5 false false\n1 6 false false\n1 7 TypeError false\n2 0 TypeError TypeError\n2 1 TypeError TypeError\n2 2 TypeError TypeError\n2 3 TypeError false\n2 4 false false\n2 5 false false\n2 6 false false\n2 7 TypeError true\n3 0 TypeError TypeError\n3 1 TypeError TypeError\n3 2 TypeError TypeError\n3 3 TypeError false\n3 4 true false\n3 5 false false\n3 6 false false\n3 7 TypeError false\n4 0 TypeError TypeError\n4 1 TypeError TypeError\n4 2 TypeError TypeError\n4 3 TypeError false\n4 4 false false\n4 5 false false\n4 6 false false\n4 7 TypeError false\n5 0 TypeError TypeError\n5 1 TypeError TypeError\n5 2 TypeError TypeError\n5 3 TypeError false\n5 4 false false\n5 5 false false\n5 6 false false\n5 7 TypeError false\n6 0 TypeError TypeError\n6 1 TypeError TypeError\n6 2 TypeError TypeError\n6 3 TypeError false\n6 4 false false\n6 5 false false\n6 6 false false\n6 7 TypeError false\n7 0 TypeError TypeError\n7 1 TypeError TypeError\n7 2 TypeError TypeError\n7 3 TypeError false\n7 4 false false\n7 5 false false\n7 6 false false\n7 7 TypeError false\n");
