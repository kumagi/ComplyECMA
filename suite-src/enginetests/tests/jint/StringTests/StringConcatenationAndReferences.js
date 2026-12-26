/*---
description: jint StringTests::StringConcatenationAndReferences
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

var foo = 'foo';
foo += 'foo';
var bar = foo;
bar += 'bar';
;
checkEval(foo, "foofoo");
checkEval(bar, "foofoobar");

;__ce.end(undefined);
