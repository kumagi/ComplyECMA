/*---
description: duk misc/test-misc-long-refcount-zero.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Long chain of references going to refcount zero.
 *
 *  In a basic refcount implementation this causes recursive C invocations
 *  of the handler for zero reference count.
 */

/*===
0
1000
2000
3000
4000
5000
6000
7000
8000
9000
10000
11000
12000
13000
14000
15000
16000
17000
18000
19000
20000
21000
22000
23000
24000
still here
===*/

var x;
var t;
var i;

for (i = 0; i < 25000; i++) {
    if ((i % 1000) == 0) {
        print(i);
    }
    t = {};
    t.ref = x;
    x = t;
}

x = null;  /* refcount to zero in the whole chain */

/* XXX: some gc stats thing here? */
print("still here");


;__ce.end("0\n1000\n2000\n3000\n4000\n5000\n6000\n7000\n8000\n9000\n10000\n11000\n12000\n13000\n14000\n15000\n16000\n17000\n18000\n19000\n20000\n21000\n22000\n23000\n24000\nstill here\n");
