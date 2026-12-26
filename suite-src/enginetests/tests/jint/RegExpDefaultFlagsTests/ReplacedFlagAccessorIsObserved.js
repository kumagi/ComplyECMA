/*---
description: jint RegExpDefaultFlagsTests::ReplacedFlagAccessorIsObserved
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reads = 0;
const original = Object.getOwnPropertyDescriptor(RegExp.prototype, 'global');
Object.defineProperty(RegExp.prototype, 'global', { get() { reads++; return false; }, configurable: true });
const replaced = 'aaa'.replace(/a/g, 'b');
Object.defineProperty(RegExp.prototype, 'global', original);
checkEval(replaced + reads + 'aaa'.replace(/a/g, 'b'), "baa1bbb");

;__ce.end(undefined);
