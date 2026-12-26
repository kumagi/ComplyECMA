/*---
description: jint StringObjectIndexKeyTests::ACanonicalNumericKeyStillResolves
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new String('hello');
checkEval(['0' in s, '4' in s, '5' in s, s[1], s['3']].join(','), "true,true,false,e,l");

;__ce.end(undefined);
