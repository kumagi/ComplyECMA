/*---
description: duk wtf8/test-wtf8-charcodeat-1.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
-1 NaN undefined
0 102 102
1 111 111
2 111 111
3 55357 128169
4 56489 56489
5 98 98
6 97 97
7 114 114
8 NaN undefined
8 NaN undefined
7 114 114
6 97 97
5 98 98
4 56489 56489
3 55357 128169
2 111 111
1 111 111
0 102 102
-1 NaN undefined
-1 NaN undefined
0 102 102
1 111 111
2 111 111
3 55357 128169
4 56489 56489
5 98 98
6 97 97
7 114 114
8 120 120
9 120 120
10 120 120
11 120 120
12 120 120
13 120 120
14 120 120
15 120 120
16 120 120
17 120 120
18 120 120
19 120 120
20 120 120
20 120 120
19 120 120
18 120 120
17 120 120
16 120 120
15 120 120
14 120 120
13 120 120
12 120 120
11 120 120
10 120 120
9 120 120
8 120 120
7 114 114
6 97 97
5 98 98
4 56489 56489
3 55357 128169
2 111 111
1 111 111
0 102 102
-1 NaN undefined
===*/

function testOne(s, startIdx, endIdx) {
    for (var i = startIdx; i <= endIdx; i++) {
        print(i, s.charCodeAt(i), s.codePointAt(i));
    }
    for (var i = endIdx; i >= startIdx; i--) {
        print(i, s.charCodeAt(i), s.codePointAt(i));
    }
}

function test() {
    var str = 'foo\u{1f4a9}bar';
    testOne(str, -1, str.length);

    var str = 'foo\u{1f4a9}bar' + ('x').repeat(1000);
    testOne(str, -1, 20);
}

test();


;__ce.end("-1 NaN undefined\n0 102 102\n1 111 111\n2 111 111\n3 55357 128169\n4 56489 56489\n5 98 98\n6 97 97\n7 114 114\n8 NaN undefined\n8 NaN undefined\n7 114 114\n6 97 97\n5 98 98\n4 56489 56489\n3 55357 128169\n2 111 111\n1 111 111\n0 102 102\n-1 NaN undefined\n-1 NaN undefined\n0 102 102\n1 111 111\n2 111 111\n3 55357 128169\n4 56489 56489\n5 98 98\n6 97 97\n7 114 114\n8 120 120\n9 120 120\n10 120 120\n11 120 120\n12 120 120\n13 120 120\n14 120 120\n15 120 120\n16 120 120\n17 120 120\n18 120 120\n19 120 120\n20 120 120\n20 120 120\n19 120 120\n18 120 120\n17 120 120\n16 120 120\n15 120 120\n14 120 120\n13 120 120\n12 120 120\n11 120 120\n10 120 120\n9 120 120\n8 120 120\n7 114 114\n6 97 97\n5 98 98\n4 56489 56489\n3 55357 128169\n2 111 111\n1 111 111\n0 102 102\n-1 NaN undefined\n");
