/*---
description: jint StringObjectIndexKeyTests::ANonCanonicalNumericKeyCanBeAnOrdinaryOwnProperty
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new String('hello');
s['01'] = 'x';
checkEval(['01' in s, s['01'], s[1]].join(','), "true,x,e");

;__ce.end(undefined);
