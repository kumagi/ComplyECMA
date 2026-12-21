/*---
description: sm ecma_6/Generators/yield-non-regexp.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-Generators-shell.js, sm-shell.js]
flags: [noStrict]
---*/
var BUGNUMBER = 1099956;
var summary =
  "The token next to yield should be tokenized as non-operand if yield is " +
  "a valid name";

printBugNumber(BUGNUMBER);
printStatus(summary);

var yield = 12, a = 3, b = 6, g = 2;
var yieldParsedAsIdentifier = false;

yield /a; yieldParsedAsIdentifier = true; b/g;

assertEq(yieldParsedAsIdentifier, true);

reportCompare(true, true);

;__ce.end(undefined);
