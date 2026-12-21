/*---
description: duk bi-math/test-bi-math-sign.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.sign()
 */

/*@include util-number.js@*/

/*===
function true false true
1
-1
-1
-0
0
1
1
NaN
0
NaN
valueOf 1
1
valueOf 2
toString 2
-1
valueOf 3
toString 3
NaN
===*/

var pd = Object.getOwnPropertyDescriptor(Math, 'sign');
print(typeof pd.value, pd.writable, pd.enumerable, pd.configurable);
print(Math.sign.length);

[ -1/0, -123.1, -0, +0, 123.1, 1/0,
  0/0, '', 'x',
  { valueOf: function () { print('valueOf 1'); return 123 },
    toString: function () { print('toString 1'); return -321; } },
  { valueOf: function () { print('valueOf 2'); return {} },  // fails
    toString: function () { print('toString 2'); return -321; } },
  { valueOf: function () { print('valueOf 3'); return {} },  // fails
    toString: function () { print('toString 3'); return 'x'; } },  // -> NaN
].forEach(function (v, i) {
    x = Math.sign(v);
    print(toStringExact(x));
});


;__ce.end("function true false true\n1\n-1\n-1\n-0\n0\n1\n1\nNaN\n0\nNaN\nvalueOf 1\n1\nvalueOf 2\ntoString 2\n-1\nvalueOf 3\ntoString 3\nNaN\n");
