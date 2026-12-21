/*---
description: duk bi-math/test-bi-math-constants.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math constants
 */

/*@include util-number.js@*/

/*===
rounded constant test
2718282
2302585
693147
1442695
434294
3141593
707107
1414214
===*/

/* Rounded constant test. */

print('rounded constant test');
printRounded6(Math.E);
printRounded6(Math.LN10);
printRounded6(Math.LN2);
printRounded6(Math.LOG2E);
printRounded6(Math.LOG10E);
printRounded6(Math.PI);
printRounded6(Math.SQRT1_2);
printRounded6(Math.SQRT2);

/*===
exact constant test
2.718281828459045
2.302585092994046
0.6931471805599453
1.4426950408889634
0.4342944819032518
3.141592653589793
0.7071067811865476
1.4142135623730951
===*/

/* Exact constant test. The results were taken from V8 and compared
 * against Rhino.
 */

print('exact constant test');
printExact(Math.E);
printExact(Math.LN10);
printExact(Math.LN2);
printExact(Math.LOG2E);
printExact(Math.LOG10E);
printExact(Math.PI);
printExact(Math.SQRT1_2);
printExact(Math.SQRT2);


;__ce.end("rounded constant test\n2718282\n2302585\n693147\n1442695\n434294\n3141593\n707107\n1414214\nexact constant test\n2.718281828459045\n2.302585092994046\n0.6931471805599453\n1.4426950408889634\n0.4342944819032518\n3.141592653589793\n0.7071067811865476\n1.4142135623730951\n");
