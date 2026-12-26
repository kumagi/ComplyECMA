/*---
description: jint RegExpDefaultFlagsTests::ReplacedFlagsAccessorIsObserved
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.defineProperty(RegExp.prototype, 'flags', { get() { return ''; }, configurable: true });
checkEval('aaa'.replace(/a/g, 'b') + 'aaa'.match(/a/g), "baaa");

;__ce.end(undefined);
