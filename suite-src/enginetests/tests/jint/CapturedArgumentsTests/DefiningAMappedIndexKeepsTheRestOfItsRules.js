/*---
description: jint CapturedArgumentsTests::DefiningAMappedIndexKeepsTheRestOfItsRules
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a) { Object.defineProperty(arguments, '0', { value: 5 }); return a; } f(1)
;
function f(a) { Object.defineProperty(arguments, '0', { writable: false }); a = 7; return arguments[0]; } checkEval(f(1), "1");

;__ce.end(undefined);
