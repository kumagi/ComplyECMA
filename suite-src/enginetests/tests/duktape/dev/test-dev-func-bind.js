/*---
description: duk dev/test-dev-func-bind.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
var func;

/*===

1 2
1 2 3 4
1 2 3
===*/

/* Basic cases */
print.bind(null)();
print.bind(null,1,2)();
print.bind(null,1,2)(3,4);
print.bind(null,1).bind(null,2).bind(null,3)();

/*===
2
2
1
0
0
===*/

/* XXX: length handling of bound function, improve */

function f1(x,y) {
}

print(f1.length);
func = f1.bind(null);
print(func.length);
func = f1.bind(null, 1);
print(func.length);
func = f1.bind(null, 1, 2);
print(func.length);
func = f1.bind(null, 1, 2, 3);
print(func.length);


;__ce.end("\n1 2\n1 2 3 4\n1 2 3\n2\n2\n1\n0\n0\n");
