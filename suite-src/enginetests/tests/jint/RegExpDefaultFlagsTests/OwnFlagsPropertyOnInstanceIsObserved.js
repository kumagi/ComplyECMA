/*---
description: jint RegExpDefaultFlagsTests::OwnFlagsPropertyOnInstanceIsObserved
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = /a/g;
Object.defineProperty(re, 'flags', { value: '' });
checkEval('aaa'.replace(re, 'b'), "baa");

;__ce.end(undefined);
