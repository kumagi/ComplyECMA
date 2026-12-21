/*---
description: duk dev/test-dev-label-parsing.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Simple label parsing test without actual label semantics tests.
 */

/*===
foo
bar
quux
===*/

label1:
print("foo");

label1:
label2:
print("bar");

label1:
label2:
label3:
do {
    print("quux");
} while(0);


;__ce.end("foo\nbar\nquux\n");
