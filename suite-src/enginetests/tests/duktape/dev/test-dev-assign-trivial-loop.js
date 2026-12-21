/*---
description: duk dev/test-dev-assign-trivial-loop.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
10
9
8
7
6
5
4
3
2
1
10
9
8
7
6
5
4
3
2
1
===*/

/* Simple tests for assignment */

for (i = 10; i; i -= 1) {
    print(i);
}

for (i = 10; i; i = i - 1) {
    print(i);
}


;__ce.end("10\n9\n8\n7\n6\n5\n4\n3\n2\n1\n10\n9\n8\n7\n6\n5\n4\n3\n2\n1\n");
