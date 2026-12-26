/*---
description: jint RegExpDefaultFlagsTests::SubclassAccessorIsObserved
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class R extends RegExp { get flags() { return ''; } }
checkEval('aaa'.replace(new R('a', 'g'), 'b'), "baa");

;__ce.end(undefined);
