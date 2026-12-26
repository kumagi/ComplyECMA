/*---
description: jint StringTests::SplitTailAndSegmentsAreCorrect
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify('a,b,cdefghij'.split(','))
;
checkEval(JSON.stringify('a,,b'.split(',')), "[\"a\",\"\",\"b\"]");
checkEval(JSON.stringify('a<>b<>c'.split('<>')), "[\"a\",\"b\",\"c\"]");
checkEval(JSON.stringify('a,b,'.split(',')), "[\"a\",\"b\",\"\"]");

var seed = 'aB3$xQ9pLm0_kEwZ';
var s = seed;
while (s.length < 131072) s += s;
var parts = ('HEADER|' + s).split('|');   // ['HEADER', s]
var tail = parts[1];
checkEval(parts.length === 2 &&
    parts[0] === 'HEADER' &&
    tail.length === s.length &&
    tail === JSON.parse(JSON.stringify(s)) ? 'ok' : 'fail', "ok");


;__ce.end(undefined);
